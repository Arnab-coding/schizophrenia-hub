# Schizophrenia Hub — Clinical Atlas

**Knowledge. Clinical Practice. Recovery.**

A responsive educational platform about schizophrenia and related psychotic disorders, designed for clinical learners and professionals as well as people living with psychosis and their families.

## Included in the first release

- Editorial landing page with four learning pathways
- Clinical Atlas: history-taking prompts, mental state examination framework, differential diagnosis considerations, treatment principles and safety reminders
- Patient & Family: accessible, recovery-oriented information
- Learning Room: interactive formative quiz with explanations and scoring
- Guidelines & Library: public resources from WHO, NICE and NIMH
- Responsive navigation, custom visual identity and typography
- PWA manifest, app icon and service-worker caching for previously visited routes
- GitHub Actions workflow for type checking and production builds

## Visual system

Warm paper (#F2EBDD), deep forest (#253C35), sage (#71816A), terracotta (#C77D59), sand (#E8C9A9) and charcoal (#353A43). The interface aims to feel like a contemporary clinical journal rather than a generic SaaS dashboard.

## Run locally

Requires Node.js 20 or later. Run `npm install`, then `npm run dev`, and open http://localhost:3000.

For a production build, run `npm run build` followed by `npm run start`.

## Deploy

Import this repository into Vercel and use the default Next.js build settings. No environment variables are required for the current educational experience.

## Safety and content notes

This project is educational, not a clinical decision-support system. It does not replace individual assessment, qualified supervision, local protocols or emergency care. Do not enter identifiable patient information.

Diagnostic criteria are summarised at a high level; proprietary DSM-5-TR and ICD-11 text is not reproduced. Medication choices, doses and monitoring schedules are not presented as prescriptive instructions. Verify current recommendations against authorised, jurisdiction-specific sources.

The external resource list is a starting collection, not a comprehensive or automatically updated guideline database. Check issuing organisations directly for current versions and dates.

## Roadmap

1. Expand reviewed clinical modules and references with source, version and review metadata.
2. Add searchable glossary, bookmarks and structured assessment templates.
3. Add detailed medication and physical-health monitoring reference content with citations and jurisdictional caveats.
4. Add validated learning content and licensing-aware rating-scale references.
5. Add automated tests, accessibility review and release workflow.
6. Consider authenticated user features only after privacy and security review. Avoid storing patient-identifiable information.
