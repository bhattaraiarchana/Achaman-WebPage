const crypto = require("node:crypto");
const fs = require("node:fs/promises");
const http = require("node:http");
const path = require("node:path");
const { URL } = require("node:url");

const ROOT_DIR = path.resolve(__dirname, "..");
const PUBLIC_DIR = ROOT_DIR;
const CONTENT_PATH = path.join(ROOT_DIR, "data", "content.json");
const ADMIN_DIR = path.join(__dirname, "admin");
const PORT = Number(process.env.PORT || 4173);
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const SESSION_COOKIE = "achamanAdminSession";
const sessions = new Map();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function send(res, statusCode, body, headers = {}) {
  res.writeHead(statusCode, {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    ...headers
  });
  res.end(body);
}

function sendJson(res, statusCode, payload) {
  send(res, statusCode, JSON.stringify(payload), {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
    if (Buffer.concat(chunks).length > 1024 * 1024) {
      throw new Error("Request body is too large.");
    }
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

async function readContent() {
  const raw = await fs.readFile(CONTENT_PATH, "utf8");
  return JSON.parse(raw);
}

async function writeContent(content) {
  await fs.mkdir(path.dirname(CONTENT_PATH), { recursive: true });
  await fs.writeFile(CONTENT_PATH, `${JSON.stringify(content, null, 2)}\n`, "utf8");
}

function parseCookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || "")
      .split(";")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => {
        const index = item.indexOf("=");
        return [item.slice(0, index), decodeURIComponent(item.slice(index + 1))];
      })
  );
}

function getSession(req) {
  const token = parseCookies(req)[SESSION_COOKIE];
  if (!token) return null;
  const session = sessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    sessions.delete(token);
    return null;
  }
  return session;
}

function createSession(res) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, {
    username: ADMIN_USERNAME,
    expiresAt: Date.now() + 1000 * 60 * 60 * 8
  });
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=28800`
  );
}

function clearSession(req, res) {
  const token = parseCookies(req)[SESSION_COOKIE];
  if (token) sessions.delete(token);
  res.setHeader("Set-Cookie", `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`);
}

function safeCompare(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function sanitizeContent(content) {
  const allowedTopLevel = ["site", "home", "about", "services", "notices", "programs", "gallery", "team"];
  const cleaned = {};
  allowedTopLevel.forEach((key) => {
    if (content && Object.prototype.hasOwnProperty.call(content, key)) {
      cleaned[key] = content[key];
    }
  });
  return cleaned;
}

async function serveStatic(req, res, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const decoded = decodeURIComponent(requestedPath);
  const filePath = path.normalize(path.join(PUBLIC_DIR, decoded));

  if (!filePath.startsWith(PUBLIC_DIR) || filePath.includes(`${path.sep}.git${path.sep}`)) {
    send(res, 403, "Forbidden", { "Content-Type": "text/plain; charset=utf-8" });
    return;
  }

  try {
    const stats = await fs.stat(filePath);
    if (!stats.isFile()) {
      send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const body = await fs.readFile(filePath);
    send(res, 200, body, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-store" : "public, max-age=3600"
    });
  } catch {
    send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
  }
}

async function serveAdminAsset(req, res, pathname) {
  const relative = pathname.replace("/admin/", "");
  const filePath = path.normalize(path.join(ADMIN_DIR, relative));
  if (!filePath.startsWith(ADMIN_DIR)) {
    send(res, 403, "Forbidden", { "Content-Type": "text/plain; charset=utf-8" });
    return;
  }
  try {
    const ext = path.extname(filePath).toLowerCase();
    const body = await fs.readFile(filePath);
    send(res, 200, body, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
  } catch {
    send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
  }
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const { pathname } = url;

  try {
    if (req.method === "GET" && pathname === "/api/content") {
      sendJson(res, 200, await readContent());
      return;
    }

    if (req.method === "GET" && pathname === "/api/admin/session") {
      const session = getSession(req);
      sendJson(res, 200, {
        authenticated: Boolean(session),
        username: session ? session.username : null,
        configured: Boolean(ADMIN_PASSWORD)
      });
      return;
    }

    if (req.method === "POST" && pathname === "/api/admin/login") {
      if (!isSameOrigin(req)) {
        sendJson(res, 403, { error: "Invalid request origin." });
        return;
      }
      if (!ADMIN_PASSWORD) {
        sendJson(res, 503, { error: "ADMIN_PASSWORD is not configured on the server." });
        return;
      }
      const body = await readJsonBody(req);
      if (body.username === ADMIN_USERNAME && safeCompare(String(body.password || ""), ADMIN_PASSWORD)) {
        createSession(res);
        sendJson(res, 200, { authenticated: true, username: ADMIN_USERNAME });
        return;
      }
      sendJson(res, 401, { error: "Invalid admin credentials." });
      return;
    }

    if (req.method === "POST" && pathname === "/api/admin/logout") {
      clearSession(req, res);
      sendJson(res, 200, { authenticated: false });
      return;
    }

    if (req.method === "PUT" && pathname === "/api/admin/content") {
      if (!isSameOrigin(req)) {
        sendJson(res, 403, { error: "Invalid request origin." });
        return;
      }
      if (!getSession(req)) {
        sendJson(res, 401, { error: "Admin login required." });
        return;
      }
      const body = await readJsonBody(req);
      const content = sanitizeContent(body.content);
      await writeContent(content);
      sendJson(res, 200, { content });
      return;
    }

    if (req.method === "GET" && pathname === "/admin") {
      await serveAdminAsset(req, res, "/admin/index.html");
      return;
    }

    if (req.method === "GET" && pathname.startsWith("/admin/")) {
      await serveAdminAsset(req, res, pathname);
      return;
    }

    if (req.method === "GET" || req.method === "HEAD") {
      await serveStatic(req, res, pathname);
      return;
    }

    sendJson(res, 405, { error: "Method not allowed." });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Server error." });
  }
}

http.createServer(handleRequest).listen(PORT, () => {
  console.log(`Achaman website running at http://127.0.0.1:${PORT}`);
  if (!ADMIN_PASSWORD) {
    console.log("Admin editing is disabled until ADMIN_PASSWORD is set.");
  }
});
