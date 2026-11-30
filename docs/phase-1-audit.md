# Achaman Website Redevelopment — Phase 1 Audit

## Project decisions
- Backend: Django
- Database: PostgreSQL
- Public frontend: Django templates, HTML, CSS and JavaScript
- Admin: custom Django-backed dashboard
- Languages: English and Nepali
- Delivery: complete company website and CMS
- Existing live branch: `main` (preserve unchanged during redevelopment)
- Development branch: `redesign/phase-1-foundation`

## Existing source audit

### Current strengths to preserve
- Existing Achaman identity and logo asset reference.
- English/Nepali translation dictionary and language toggle.
- Light/dark theme preference.
- Existing pages for About, Services, Programs, Research & Proposals, Notices, Gallery and Contact.
- Clear institutional positioning around education development, teacher training, research, documentation and academic support.
- Existing contact details and WhatsApp entry point (verify with the organisation before production).

### Current limitations to address
1. The website is static HTML hosted through GitHub Pages; it has no Django backend or persistent content database.
2. Notices, gallery items and programs are hard-coded arrays in `assets/js/main.js`.
3. The contact form currently displays a success message and resets the form; it does not submit or persist an enquiry.
4. Translation is applied client-side through `data-i18n` and localStorage rather than language-specific, server-rendered content routes.
5. The homepage contains explicitly marked placeholder impact statistics, partner/testimonial content, gallery material and notices. These must not be presented as verified facts.
6. Shared navigation/footer markup is repeated across static pages.
7. The current homepage has a trust/credibility section, but it needs real approved evidence before publication.

## Redevelopment principles
- Preserve the current live site while development happens on a separate branch.
- Reuse verified content, logo and suitable existing assets; do not blindly port static markup.
- Use Django templates for public pages and a custom dashboard.
- Use PostgreSQL for persistent content and enquiry records.
- Use explicit English and Nepali content fields for the first release.
- Use draft/published/archived states and permission checks for managed content.
- Store uploaded media in persistent object storage in production, not an ephemeral application filesystem.
- Keep Django's built-in admin restricted to trusted superusers for technical administration.
- Do not invent statistics, partners, testimonials, project outcomes or organisational credentials.

## Proposed public information architecture
- Home
- About Us: story, mission, vision, values, approach, team
- What We Do: services and thematic areas
- Programs: training, workshops, academic support, Shikshak Sewa sub-program
- Projects & Research: portfolio, case studies and reports
- News & Publications: notices, articles, publications/downloads
- Gallery: activities, events and field documentation
- Contact: enquiry form and organisation contact details

## Initial content modules
- Pages
- Services
- Programs
- Projects
- News / Notices / Articles
- Publications
- Gallery categories and items
- Team members
- Partners
- Contact enquiries
- Site settings
- User roles and audit events

## Phase 1 deliverables
1. Confirmed sitemap and content inventory.
2. Shared design system (colours, typography, spacing, buttons, cards, responsive rules).
3. Homepage and reusable inner-page design direction.
4. Django project foundation plan and data model specification.

## Open content verification items
- Confirm official organisation name and logo files.
- Verify public email, phone, address and WhatsApp number.
- Confirm real impact figures or remove the statistics strip.
- Obtain permission for partner names/logos and testimonials.
- Replace all sample notices/programs/gallery records with approved real content or omit them.
- Confirm team member names, titles, biographies and photographs.
