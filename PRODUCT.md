# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, served equally; the site must not favor one over the other:

- **Hiring teams and recruiters** (local and remote international) evaluating Daniel Loyo for a full stack role. Their job: judge breadth, depth and seniority quickly, then reach out for an interview.
- **Freelance clients** (businesses and brands) looking for a developer to build a product. Their job: trust that Daniel can deliver end to end, then get in touch for a quote.

## Product Purpose

Personal portfolio of Daniel Loyo, full stack software developer. It presents who he is, his work experience and his projects, and turns a visit into contact (contact form, email, LinkedIn, GitHub, downloadable CV). Success means qualified messages from both audiences.

## Positioning

A full stack developer whose range spans the whole delivery chain, from mobile apps to cloud backends to enterprise ERP integration, for products used by thousands of users:

- Mobile: iPhone (iOS) apps and cross-platform apps with Kotlin.
- Backend: AWS microservices in JavaScript/TypeScript, Go and Python; NestJS REST APIs.
- Data: relational database administration, stored procedures, TypeORM, PostgreSQL.
- Enterprise: development on ERPs (Softland, SAP), including SAP invoice and payment synchronization.
- Deployment: AWS deployments, Java WAR deployments and database deployments.
- Frontend: Vue.js dashboards, Next.js/React sites.

The current hero subtitle ("Software Developer - Focused in Frontend") is outdated and must change to the full stack positioning.

## Operating Context

- Content (presentation, bio, work experience, projects, social links) is managed in Sanity CMS and loaded server side.
- Contact form sends email through Resend.
- A CV is served as `public/CV.pdf`.
- Visitors arrive from links (LinkedIn, CV, direct shares); the Open Graph image is `public/images/og-image.png`.

## Capabilities and Constraints

- Stack in place: Next.js 15 (App Router), React 19, Chakra UI v3, Panda CSS, Tailwind 4, framer-motion, next-themes, Sanity, Resend, Zod. Hexagonal structure under `features/portfolio` (domain, application, infrastructure) with UI in `UIComponents/`.
- **Bilingual ES/EN** is required: language switching, with content in both languages (Sanity content must support both).
- Work experience to add: **Intelix** (role, period and project details not yet provided).
- Open: concrete user-count figures and project names behind the "thousands of users" claim; exact meaning of the WAR deployments (assumed Java WAR).

## Brand Commitments

- Name: Daniel Loyo.
- The visual direction borrows the DNA of Daniel's own apparel brand (provisional name "Future", documented in Notion): minimalist, in the spirit of Teenage Engineering, optimistic retrofuturism. Defined in DESIGN.md, not here.
- Voice from that brand: "sober voice, bold object". Precise, professional and clean, like a lab engineer; the work is what surprises, not the copy. Never dark or dystopian.
- Credit Takuya Matsuyama (craftz.dog) in the footer if any of his MIT code is reused. His 3D voxel dog must not be used.

## Evidence on Hand

- Work experience: Tiendas Daka, Full Stack Developer (NestJS, Vue.js, TypeORM, PostgreSQL, SAP integration). Intelix experience pending details.
- Projects in the mock repository: Mercadito Ecommerce (Next.js, Clean Architecture), Avoshop Ecommerce (Next.js, Framer Motion).
- CV: `public/CV.pdf`.
- No testimonials, client logos or metrics on hand; do not fabricate them.

## Product Principles

1. Show range with proof: every claimed capability links to a real role or project.
2. Two doors, one site: hiring teams and clients each find their path to contact without friction.
3. Sober voice, bold object: copy stays short and precise; craft carries the impression.
4. Content lives in the CMS, in both languages; nothing important is hardcoded in one language.
