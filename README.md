# ACAPHE — Redesigned Website

A complete visual redesign of the ACAPHE (American Council for Accreditation of Professional and Higher Education) website.
All content, headings, statistics, form fields and navigation destinations are carried over from the original site.

## Technology

- HTML5 · CSS3 · Bootstrap 5.3.3 (grid, containers, utilities, components) · Vanilla JavaScript · Bootstrap Icons 1.11.3
- Self-hosted fonts: Space Grotesk (display), Inter (body), Instrument Serif (editorial accents)
- No build step, no framework, no external CDN calls — everything is inside this folder

## Run it

Open `index.html` directly in a browser, or serve the folder locally:

```
python3 -m http.server 8080
# → http://localhost:8080
```

## Structure

```
index.html                      Home
about.html                      About
accreditation.html              Accreditation Services (details)
accreditation-process.html      Accreditation Process
affiliation-process.html        Affiliation Process (original URL /affiliation_process)
institutions.html               Institutions & Providers
membership.html                 Membership
recognition-verification.html   Recognition & Verification
standards-framework.html        Standards & Framework
resources.html                  Resources
policies.html                   Policies & Compliance
contact.html                    Contact
apply.html                      Application for Accreditation & Affiliation + Membership application
privacy-policy.html · terms.html · refund-policy.html
assets/
  css/style.css                 All custom styles, organised and commented section by section
  css/fonts.css                 @font-face declarations
  js/main.js                    Interactions only (reveal, counters, hover menus, validation, scroll-spy)
  vendor/                       Bootstrap 5.3.3 + Bootstrap Icons (local)
  fonts/                        woff2 files (latin subset)
  img/                          Logo (seal + full lockup) and optimised photography
```

## Forms & back-end integration

Form field names, labels, placeholders, select options and endpoints are identical to the live site:

| Form | Fields | Endpoint (POST) |
|---|---|---|
| Application for Accreditation & Affiliation (`apply.html`) | full_name, email, phone, institution_name, designation, country, category | `https://acaphe.us/accreditation_store` |
| Membership application (`apply.html#membership`) | full_name, email, phone, institution_name, designation, country (+ hidden `category`) | `https://acaphe.us/accreditation_store` |
| Contact (`contact.html`) | name, email, phone, subject, message | `https://acaphe.us/contact_store` |
| Newsletter (footer, every page) | email | `https://acaphe.us/subscribe_store` |

Each form includes an empty hidden `_token` field. The original site is Laravel-backed, so populate it server-side
(e.g. `<input type="hidden" name="_token" value="{{ csrf_token() }}">`) when the markup is moved into the application templates.

## Notes on content fidelity

- Every text line from the 15 original pages was programmatically verified as present in the redesign.
- Deliberate corrections (no meaning changed): the contact button typo "Send Inquriy" → "Send Inquiry"; one duplicated
  "Renewal application prior to expiry" bullet shown once; nine dead `*.html` footer/nav links re-pointed to the live pages;
  the site-wide "Apply Now" modal replaced by a dedicated `apply.html` page.
- The original `/affiliation_process` page is an exact duplicate of the Accreditation Process page; both are kept, each with its own layout.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari (uses CSS `clamp()`, `overflow: clip`, CSS Grid and IntersectionObserver).
Tested from 350px to 1920px with no horizontal overflow.
