# Pa-Auk Society

A responsive multilingual website built with **React, TypeScript, Tailwind CSS 3.4, and Vite**. Content and original monastery photographs are adapted from [paauksociety.org](https://paauksociety.org/).

## Run locally

Requires Node.js 22.12+ (Node.js 24 recommended).

```sh
npm install
npm run dev
```

Open **http://127.0.0.1:5180**. On Windows PowerShell, use `npm.cmd` instead of `npm` if the execution policy blocks `npm.ps1`.

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Browser compatibility

The browser policy lives in `package.json` under `browserslist`: iOS Safari 14.5+, desktop Safari 14.1+, Chrome/Edge 88+, and Firefox 90+. This includes iPhone 7 running iOS 15. Devices running earlier iOS releases are outside the current support target.

Tailwind CSS 3.4 is used because Tailwind 4 requires Safari 16.4+. Vite uses the same browser policy for JavaScript transforms and bundled runtime polyfills; Autoprefixer and CSS minification also use these targets. The build runs `scripts/check-compat.mjs` to guard against accidentally emitting unsupported CSS layers, modern colour functions, or losing the mobile viewport fallback.

Selected radio styling uses an explicit state class instead of `:has()`. Viewport heights, focus outlines, and optional region-name formatting have older-browser fallbacks. Actual iPhone 7/Safari device testing has not been performed in this environment. References: [Tailwind compatibility](https://tailwindcss.com/docs/compatibility#browser-support), [Vite browser compatibility](https://vite.dev/guide/build#browser-compatibility).

## Engineering conventions

All changes follow the [repository engineering rules](documentation/PROJECT_HISTORY.md): DRY, a single source of truth, reusable UI components, separation of concerns, and a duplicate code audit for every batch.

GitHub origin uses the account-specific SSH alias: `git@github.com-wzhtoo:wzhtoo/paauksociety-org.git`.

## Documentation / စာတမ်းများ

**MY:** လုပ်ဆောင်ပြီးသားအဆင့်များ၊ နောက်လုပ်ငန်းများ၊ workflow နှင့် Codex ဖြင့် ဆက်တည်ဆောက်ပုံကို [documentation](documentation/README.md) တွင် မြန်မာ/အင်္ဂလိပ် နှစ်ဘာသာဖြင့် ဖတ်နိုင်သည်။ မူရင်း history ကို [documentation/PROJECT_HISTORY.md](documentation/PROJECT_HISTORY.md) သို့ ရွှေ့ထားသည်။ Codex နှင့် ပြန်စလျှင် [handoff prompt](documentation/CODEX_HANDOFF.md#resumption-prompt) ကို သုံးပါ။

**EN:** Read the bilingual [documentation index](documentation/README.md) for completed work, next steps, workflow and Codex resumption. The original history now lives at [documentation/PROJECT_HISTORY.md](documentation/PROJECT_HISTORY.md). Use the [handoff prompt](documentation/CODEX_HANDOFF.md#resumption-prompt) when starting a new Codex task.

## Pages and features

- One continuous public page containing Home, Our society, Pariyatti, Visitor guide, Dhamma connections and Contact. Header/footer links scroll to the matching section without replacing the other content; the active navigation item follows scrolling. Application and Admin retain their dedicated routes.
- Six languages: English, Myanmar, Simplified Chinese, Thai, Sinhala, and Vietnamese. Navigation, page content, FAQ, contact information, and page titles update together.
- One fixed monastery palette: ivory, sand, muted gold, and clay accents across the public site, application and admin workspace. There is no appearance switch; saved theme choices and device dark mode do not change the palette. Fonts remain unchanged. UI surfaces, overlays, borders and shadows avoid black.
- Language preferences are remembered on the device when browser storage is available.
- Searchable FAQ with topic filters and accessible native accordions.
- Six-step application worksheet based on the supplied reference screenshots: identity, stay and practice, contact, emergency contact, photo and conditional ordination details, and a review. Required fields, date order, phone/email formats, and photo size/type are validated before progressing. Review output supports printing and the browser's Save as PDF option.
- Responsive navigation with left-side mobile hamburger/drawers on both public and admin pages, keyboard focus states, skip link, reduced-motion support, and a custom not-found page.
- Links to the centre’s official application portal, email, telephone, Google Maps, and associated organisations.
- Self-hosted fonts and photographs; the page does not depend on third-party image or font servers.

## Content and editing

- `src/content.ts`: canonical public-section order, anchor URLs, legacy routes, navigation labels/titles, contact details, FAQ and related links.
- `src/pages/`: bilingual page content and layouts.
- `src/pages/SinglePage.tsx` and `useSectionNavigation.ts`: continuous section rendering, active-section tracking and sticky-header scroll spacing. Old URLs such as `/contact`, `/contact-us`, `/faq` and `/paliyati` redirect to their matching `/#section` anchors.
- `src/i18n.tsx`: supported languages, language state, and translation helpers.
- `src/locales/catalogue.ts`: Chinese, Thai, Sinhala, and Vietnamese translations, with Myanmar labels for shared controls. English and Myanmar content remain beside each other in the page and content files.
- `src/palette.css`: the single colour source for public, application, admin and shared dialog UI. Vite derives the browser chrome colour from the ivory token.
- `src/Preferences.tsx`: accessible language selector.
- `src/ui/PreferenceMenu.tsx`: language menu with keyboard navigation, focus handling, and viewport bounds. Menus render outside the sticky header so they cannot be clipped by it.
- `src/ui/Modal.tsx` and `src/ui/modal.css`: shared left navigation drawers and admin dialogs, including focus management and scroll locking.
- `src/preferences.css`: language typography and mobile header controls.
- `src/components.tsx`: shared navigation, footer, and content components.
- `tailwind.config.ts` and `postcss.config.mjs`: Tailwind 3 utilities and vendor prefixes, using the colour/font variables defined in CSS.
- `src/styles.css`: shared typography and responsive styles using the palette tokens.
- `src/lib/browser.ts`: shared viewport, focus, scroll-lock and optional Intl fallbacks.
- `src/lib/validation.ts`: shared email and calendar-date validation for the worksheet and staff intake.
- `src/ui/pagination.ts`: shared page clamping and slice bounds for admin lists and pagination controls.
- `src/application/`: form components, validation schema, country options, and six-language form messages.
- `src/application.css`: application layout, form states, mobile alignment and A4 print styles.

This is a frontend implementation. The application worksheet holds entered details and photos in memory for the current page; they are not uploaded, saved to browser storage, or sent to the centre. Leaving or refreshing clears the form. Applicants can review and print/save a PDF, then complete official submission at **https://apply.paauksociety.org/**. No submission API is configured, and the worksheet does not claim to submit or approve an application. The displayed centre guidelines are a preparation summary; the official portal contains the full conditions. Contact links use the visitor’s phone or email application. Confirm current arrangements with the centre before travel. Non-English content is translated for this implementation; it is not an official translation supplied by the society. Translations are bundled locally and do not use an external translation service. Thai, Sinhala, and Myanmar fonts are self-hosted; Chinese uses available system fonts.

Source pages reviewed on 28 November 2026:

- https://paauksociety.org/
- https://paauksociety.org/application/
- https://paauksociety.org/paliyati/
- https://paauksociety.org/faq/
- https://paauksociety.org/contact-us/

Photographs and the Asoka Lions emblem are downloaded from the original site’s `wp-content/uploads/2019/06/` directory. Original rights remain with their respective owners.

## Static hosting

Deploy `dist/` to your preferred static host. Configure the host to serve `index.html` for application routes so direct links and browser refreshes work. `public/_redirects` provides this fallback for hosts that support Netlify-style redirects. For Nginx, use `try_files $uri $uri/ /index.html;`. Existing URLs `/paliyati` and `/contact-us` are also supported.

### Vercel

Import `wzhtoo/paauksociety-org` from GitHub, select the **Vite** framework preset, keep the root directory at the repository root, and use `npm run build` with output directory `dist`. The install command can stay automatic or use `npm ci`. Select `main` as the production branch. The current frontend does not require new environment variables.

The root `vercel.json` supplies the SPA rewrite required for direct links and refreshes on routes such as `/application`, `/faq`, and `/contact`. After deployment, open and refresh these routes to verify routing. Official reference: [Vite SPAs on Vercel](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas).

The shared stylesheet hides Vercel's injected toolbar on public and admin pages. To disable the toolbar injection at the platform level too, open this project's **Settings → General → Vercel Toolbar** and set both **Pre-Production Deployments** and **Production Deployments** to **Off**. This dashboard setting is separate from the website's CSS. Official reference: [Vercel Toolbar visibility](https://vercel.com/docs/vercel-toolbar/managing-toolbar#enable-or-disable-the-toolbar-project-wide).

For connecting the original `paauksociety.org` domain, see the detailed Burmese guide in [PROJECT_HISTORY.md](documentation/PROJECT_HISTORY.md). It covers ownership and repository checks, backups, subdomain review, DNS and email dependencies, legacy URLs, application/CMS integration, launch checks, and rollback. These are planned operations; documenting them does not change the original website or its services.

## Admin workspace

The staff workspace at `/admin` shares the public site's fixed monastery palette and language control. It includes application triage and notes, manual intake, filtered CSV export, centre capacity/admissions management, scoped staff access, and an automatic audit log. The admin bundle loads separately from the public website. A memory-only demo remains available at `http://127.0.0.1:5180/admin/demo` with `npm run dev`. Production and Preview release builds omit the demo entry and sample repository; old `/admin/demo/...` links redirect to `/admin`.

Live persistence uses Supabase Auth, PostgreSQL RLS and guarded transactional RPCs. No project, credentials, default admin password or production records are included. Follow the [Burmese setup guide](supabase/README.md) to create a project, apply migrations, bootstrap the first staff account, and configure local/Vercel environments. Until configured, staff sign-in is unavailable; the local development demo remains usable. The existing public worksheet and official application portal are not automatically connected to this database.

Staff sessions use Supabase's browser persistence and automatic token refresh, so a valid session survives page refreshes and reopening the site. Passwords are not stored. Sign out clears the saved session. Browsers that block storage fall back to a page-only in-memory session.

On phones, application and staff tables reuse one semantic table as labelled cards. The admin shell uses the full viewport width, and controls use touch-friendly sizes. Shared viewport helpers account for the on-screen keyboard with an `innerHeight` fallback for older browsers; dialogs preserve page scroll and keyboard focus. The existing browser policy also applies to admin pages. Automated checks do not replace real iPhone/Safari visual testing; see the [mobile test matrix](supabase/README.md).
