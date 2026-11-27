# Repository engineering rules

These rules apply to every change in this repository, including future batches.

## DRY — Don't Repeat Yourself

- Search for existing logic with `rg` before adding a function, validation rule, configuration value, or component.
- Reuse or extend an existing implementation. Extract genuinely repeated logic into a shared function or hook with a clear owner.
- Keep abstractions tied to actual reuse; avoid speculative frameworks and unrelated refactoring.

## Single Source of Truth

- Define each permission, API contract, and product configuration in one authoritative module. Consumers must import it rather than maintain their own copies.
- Existing owners: `src/content.ts` for society/contact/navigation content; `src/i18n.tsx` for supported languages; `src/locales/catalogue.ts` for shared translations; `src/theme.tsx` for theme behavior; and `src/application/schema.ts` for application fields and validation.
- Application translations belong in `src/application/messages.ts` and are accessed through `src/application/copy.ts`.
- Browser support targets are owned by `package.json` (`browserslist`). Vite's JavaScript/CSS builds and Autoprefixer must use that policy. Keep Tailwind on the 3.4 line while iOS 14.5/15 support is required; Tailwind 4's Safari 16.4 floor is incompatible with that policy. Shared native-API fallbacks live in `src/lib/browser.ts`.
- When changing theme initialization, keep the pre-paint initialization in `index.html` consistent with the theme owner. Consolidate duplicated rules when changing that implementation.
- When a backend is introduced, establish shared request/response schemas and a canonical server permission policy before implementing consumers. Do not invent a second contract in UI components.

## Reusable UI components

- Reuse the shared header, footer, navigation, sidebar patterns, forms, tables, and loading states wherever applicable.
- Shared site components live in `src/components.tsx`; appearance/language controls live in `src/Preferences.tsx`. Both preference controls reuse `src/ui/PreferenceMenu.tsx` for positioning, keyboard input, focus, and dismissal. Header preference styling belongs only in `src/preferences.css`. Application-specific components belong in `src/application/`.
- Promote components to a shared location when multiple features need them. Keep feature-specific behavior with its feature.
- Preserve responsive layout, keyboard support, focus management, theme support, and all supported languages when modifying shared UI.

## Separation of concerns

- Keep rendering and interaction in UI components; domain schemas and validation in their owning modules; and API communication in a dedicated service layer when added.
- Keep server authorization, security enforcement, database access, and migrations outside browser UI code. UI visibility is not authorization.
- Keep credentials in environment configuration, outside tracked source and frontend bundles.
- The current application worksheet is a frontend feature. It must not claim to send or approve an application without a real, verified submission integration. Applicant details and photos currently remain in page memory.

## Duplicate code audit for every batch

1. Search the existing repository for equivalent components, helpers, schemas, and configuration before implementing the batch.
2. Identify and reuse the authoritative implementation; check callers before extracting shared behavior.
3. After changes, inspect the diff for duplicated logic, hard-coded copies of shared values, and repeated UI patterns.
4. Run checks appropriate to the change. Functional TypeScript changes normally require `npm run build` and `npm test`. Documentation-only changes require a diff/format review rather than unrelated application tests.
5. Report changes, validation, and any remaining integration or verification limits accurately.

## Repository access

- This repository uses the `wzhtoo` GitHub account and SSH host alias `github.com-wzhtoo`.
- Origin: `git@github.com-wzhtoo:wzhtoo/paauksociety-org.git`.
- Keep account-specific Git/SSH overrides local to this repository; do not change other accounts or global settings.
- Never commit private SSH keys, credentials, `.env` secrets, generated builds, dependencies, or temporary QA files.
