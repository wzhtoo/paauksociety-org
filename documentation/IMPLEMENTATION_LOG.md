# Implementation log — လုပ်ဆောင်ပြီးမှတ်တမ်း

**MY:** Git မှ စစ်နိုင်သည့် code အဆင့်များကို အောက်တွင် မှတ်တမ်းတင်ထားသည်။ “Code ပြီးသည်” ဆိုခြင်းကို “Live service စမ်းပြီးသည်” ဟု မယူဆရ။ အသေးစိတ် မူလဆုံးဖြတ်ချက်များကို [Project history](PROJECT_HISTORY.md) တွင် ဆက်ထိန်းထားသည်။

**EN:** The stages below are backed by Git history. Implemented code is distinct from a verified live service. The [project history](PROJECT_HISTORY.md) preserves the original detailed decisions.

## ၁။ Public website / Public website

**MY:** `5b5dc37` — React၊ TypeScript၊ Tailwind CSS ဖြင့် public pages၊ ဘာသာစကား ၆ မျိုးနှင့် application worksheet ကို တည်ဆောက်ထားသည်။ Form သည် အဆင့်လိုက် validation၊ photo ရွေးချယ်ခြင်း၊ review နှင့် print ကို ပံ့ပိုးသည်။ Data/photo များကို page memory ထဲတွင်သာ ထိန်းသည်။

**EN:** `5b5dc37` — Built the public pages, six-language support and application worksheet with React, TypeScript and Tailwind CSS. The form supports step validation, photo selection, review and printing; applicant data and photos remain in page memory.

## ၂။ Hosting နှင့် browser support / Hosting and browser support

**MY:** `c53c5bb` နှင့် `616501e` — Vercel SPA routing၊ port `5180`၊ Tailwind 3.4၊ JavaScript polyfills နှင့် compiled CSS compatibility checks ကို ပြင်ဆင်ထားသည်။ Browser policy ၏ မူရင်းသည် [package.json](../package.json) ဖြစ်သည်။ iPhone 7 အတွက် iOS 15 ကို ရည်မှန်းပြီး တကယ့် device QA ကျန်သည်။

**EN:** `c53c5bb` and `616501e` — Prepared Vercel SPA routing, port `5180`, Tailwind 3.4, JavaScript polyfills and compiled CSS compatibility checks. [package.json](../package.json) owns the browser targets. iPhone 7 with iOS 15 is targeted; real-device QA remains pending.

## ၃။ မူရင်း domain ချိတ်ဆက်ရေးအစီအစဉ် / Original-domain integration plan

**MY:** `5a2d3ad` — Domain ownership၊ မူရင်း repo/access၊ DNS/mail dependencies၊ backup/restore၊ legacy URLs နှင့် rollback ကို [history](PROJECT_HISTORY.md) တွင် ရေးထားသည်။ စာတမ်းရေးထားခြင်းဖြင့် မူရင်း domain၊ WordPress၊ email သို့မဟုတ် official portal ကို ပြောင်းထားခြင်း မရှိပါ။

**EN:** `5a2d3ad` — Documented domain ownership, original repository/access, DNS/mail dependencies, backups, legacy URLs and rollback in the [history](PROJECT_HISTORY.md). This plan did not change the original domain, WordPress site, email or official portal.

## ၄။ Admin နှင့် database အခြေခံ / Admin and database foundation

**MY:** `834f383` — Dashboard၊ application review/notes/manual intake/CSV၊ centre management၊ scoped staff access နှင့် activity log ကို တည်ဆောက်ထားသည်။ Demo/live repository adapters၊ Supabase Auth integration၊ migrations၊ RLS၊ guarded RPCs နှင့် first-admin bootstrap helper ရှိသည်။ Hosted project နှင့် staff accounts ကို မဖန်တီးထားပါ။

**EN:** `834f383` — Added the dashboard, application review/notes/manual intake/CSV, centre management, scoped staff access and activity log. Demo/live repository adapters, Supabase Auth integration, migrations, RLS, guarded RPCs and a first-admin bootstrap helper are implemented. A hosted project and staff accounts were not provisioned by this work.

## ၅။ Mobile layout နှင့် focus / Mobile layout and focus

**MY:** `4133c1c` နှင့် `319bb85` — Shared semantic table ကို mobile cards အဖြစ် ပြောင်းပြခြင်း၊ viewport/keyboard fallbacks၊ modal scroll/focus management နှင့် touch targets ကို ပြင်ထားသည်။ Mouse/touch click ပြီး focus border မကျန်စေဘဲ keyboard/text-entry focus ကို ဆက်ပြထားသည်။

**EN:** `4133c1c` and `319bb85` — Improved shared table-to-card layouts, viewport/keyboard fallbacks, modal scroll/focus management and touch targets. Mouse/touch focus does not retain a keyboard ring; keyboard and text-entry focus remain visible.

## ၆။ အရောင်နှင့် navigation / Palette and navigation

**MY:** `779f9cc` — Light/Dark/Warm ရွေးချယ်မှုကို ဖယ်၍ [palette.css](../src/palette.css) တစ်နေရာတည်းမှ ဆင်စွယ်၊ သဲ၊ ရွှေညိုနှင့် မြေညိုအရောင်များကို စီမံသည်။ Fonts မပြောင်းဘဲ Main/Admin mobile hamburger နှစ်ခုလုံးကို ဘယ်ဘက်ထားသည်။ Black UI backgrounds၊ borders၊ overlays နှင့် shadows မဝင်လာစေရန် build guard ရှိသည်။

**EN:** `779f9cc` — Replaced Light/Dark/Warm choices with one ivory, sand, muted-gold and clay palette owned by [palette.css](../src/palette.css). Fonts remain unchanged, and both public/admin mobile hamburger menus are on the left. Build checks guard against black UI backgrounds, borders, overlays and shadows.

## ၇။ Vercel Toolbar / Vercel Toolbar

**MY:** `5d229ac` — Injected toolbar button ကို shared stylesheet ဖြင့် ဖျောက်ထားသည်။ Vercel project lookup တွင် HTTP 403 ရသဖြင့် platform setting ကို မပြောင်းထားပါ။ Dashboard မှ ပိတ်ပုံကို [root README](../README.md#vercel) တွင် ဖော်ပြထားသည်။

**EN:** `5d229ac` — Hid the injected toolbar button in the shared stylesheet. A Vercel project lookup returned HTTP 403, so platform settings were not changed. Dashboard instructions are in the [root README](../README.md#vercel).

## ၈။ Main branch နှင့် documentation / Main branch and documentation

**MY:** `7569931` — [PR #1](https://github.com/wzhtoo/paauksociety-org/pull/1) မှ Admin branch ကို `main` ထဲ merge ဝင်ထားကြောင်း Git fetch ဖြင့် အတည်ပြုထားသည်။ ယခု `docs/bilingual-workflow` batch တွင် history ကို `documentation/` ထဲ ရွှေ့၍ bilingual index၊ workflow၊ roadmap နှင့် Codex handoff ကို ထည့်သည်။ Runtime code မပြောင်းပါ။

**EN:** `7569931` — Git fetch confirms that [PR #1](https://github.com/wzhtoo/paauksociety-org/pull/1) merged the admin branch into `main`. The `docs/bilingual-workflow` batch moves the history into `documentation/` and adds the bilingual index, workflow, roadmap and Codex handoff. It does not change runtime code.

## ၉။ Admin account menu — 29 November 2026

**MY:** Header ရှိ initials avatar ကို dropdown trigger အဖြစ် ပြောင်းပြီး account name/email/role၊ website ပြန်သွားရန်နှင့် Sign out ကို ထည့်သည်။ Demo တွင် Sign in ပါရှိပြီး Sign out သည် ရှိပြီးသား sign-in flow သို့ ပြန်သွားသည်။ Avatar/menu ကို ဖုန်းတွင်ပါ သုံးနိုင်ပြီး labels များကို language ခြောက်မျိုးဖြင့် ထည့်သည်။ Language နှင့် account menu နှစ်ခုစလုံးက shared `DropdownMenu` မှ keyboard navigation၊ Escape/outside dismissal၊ focus restoration နှင့် viewport bounds ကို ယူသည်။ အရောင်နှင့် fonts ကို မူလ owner များမှ ဆက်သုံးသည်။

**EN:** Replaced the header initials with an account dropdown showing the current name, email and role, a website link and Sign out. The demo also offers Sign in; Sign out uses the existing return-to-sign-in flow. The avatar/menu remains available on phones, with labels in all six languages. Language and account menus share `DropdownMenu` for keyboard navigation, Escape/outside dismissal, focus restoration and viewport bounds. Existing palette and font owners are reused.

**MY:** Duplicate audit တွင် ရှိပြီးသား language-menu behavior ကို shared owner ထဲ ထုတ်၍ ပြန်သုံးပြီး menu item styles ကို ပေါင်းထားသည်။ Browser access host မရသဖြင့် visual screenshot/device QA ကို မလုပ်နိုင်ခဲ့ပါ။ Automated checks သည် ထိုစစ်ဆေးမှုအစား မထိုးပါ။

**EN:** The duplicate audit extracted and reused existing language-menu behavior and unified menu-item styles. Browser access was unavailable, so screenshot/device QA could not be performed; automated checks do not replace it.

**MY:** Verification — frontend tests ၉၀ ခုနှင့် database tests ၁၈ ခု အောင်မြင်သည်။ TypeScript၊ production build၊ policy drift နှင့် browser-compatibility guards အောင်မြင်သည်။ Account menu အတွက် identity၊ Sign in/Sign out navigation၊ keyboard/typeahead၊ Escape/outside dismissal၊ focus restoration နှင့် 320px Myanmar viewport ကို စမ်းထားသည်။

**EN:** Verification passed: 90 frontend tests, 18 database tests, TypeScript, production build, policy drift and browser-compatibility guards. Account-menu coverage includes identity, Sign in/Sign out navigation, keyboard/typeahead behavior, Escape/outside dismissal, focus restoration and a 320px Myanmar viewport.

## ၁၀။ Demo ကို development အတွက်သာ ထားခြင်း / Development-only demo — 29 November 2026

**MY:** Live Admin အသုံးပြုနိုင်ပြီဖြစ်သောကြောင့် user ၏ဆုံးဖြတ်ခိုင်းချက်အရ Production/Preview release builds မှ Login demo entry ကို ဖြုတ်ပြီး `/admin/demo/...` ကို `/admin` သို့ redirect လုပ်သည်။ Demo workspace ကို development-only lazy import ခွဲထား၍ နမူနာ records နှင့် memory repository ကို release bundle ထဲ မထည့်တော့ပါ။ `npm run dev` တွင် local demo နှင့် existing UI tests ကို ဆက်သုံးနိုင်သည်။ Live Supabase data၊ staff permissions နှင့် account menu ကို မပြောင်းပါ။

**EN:** With live Admin access available, the requested product decision removes the login demo entry from Production/Preview release builds and redirects `/admin/demo/...` to `/admin`. A development-only lazy import keeps the sample records and memory repository out of release bundles. `npm run dev` retains the local demo and existing UI test coverage. Live Supabase data, staff permissions and the account menu are unchanged.

**MY:** Duplicate audit — workspace routes ကို shared module ထဲ ရွှေ့၍ live/local demo နှစ်ခုလုံးက တစ်နေရာတည်းမှ ပြန်သုံးသည်။ Login setup message သည် demo မရှိသော release တွင် နမူနာကြည့်ရန် မညွှန်တော့ဘဲ ဘာသာစကား ခြောက်မျိုးဖြင့် ပြသည်။

**EN:** Duplicate audit: shared workspace routes are reused by live and local-demo entry points. The six-language unavailable-sign-in message no longer directs release users to a missing demo.

**MY:** Verification — frontend tests ၉၄ ခု၊ database tests ၁၈ ခုနှင့် production build/compatibility guards အောင်မြင်သည်။ Release-mode tests က demo entry မရှိခြင်းနှင့် demo/deep links ကို sign-in သို့ redirect လုပ်ခြင်း စစ်သည်။ Existing tests က local demo ဆက်အလုပ်လုပ်ကြောင်း စစ်သည်။ Generated JavaScript တွင် demo login markup၊ sample identity/records နှင့် DemoWorkspace chunk မပါကြောင်း၊ demo route က `/admin` သို့ redirect ဖြစ်ကြောင်း စစ်ပြီးဖြစ်သည်။ Browser visual/device QA မလုပ်ထားပါ။

**EN:** Verification passed: 94 frontend tests, 18 database tests and the production build/compatibility guards. Release-mode tests cover removal of the demo entry and redirects from demo/deep links to sign-in; existing tests exercise the retained local demo. Generated JavaScript was checked for absent demo-login markup, sample identity/records and DemoWorkspace chunks, and for the `/admin` redirect. Browser visual/device QA was not performed.

## ၁၁။ Refresh နောက် Admin session ဆက်ရှိခြင်း / Preserve Admin session on refresh — 29 November 2026

**MY:** `persistSession: false` ကြောင့် refresh လုပ်တိုင်း login session ပျောက်နေမှုကို Supabase ၏ ရှိပြီးသား browser persistence ဖွင့်၍ ပြင်သည်။ Automatic token refresh နှင့် session restore ကို SDK က ဆက်တာဝန်ယူပြီး password မသိမ်းပါ။ ရှိပြီးသား Sign out flow က သိမ်းထားသော session ကို ဖျက်သည်။ Staff profile ကို reload တွင် ပြန်စစ်သော existing flow နှင့် database permissions မပြောင်းပါ။ Duplicate audit တွင် SDK ၏ storage/fallback ကို ပြန်သုံး၍ session store အသစ် မထည့်ပါ။

**EN:** Enabled Supabase's existing browser persistence to fix refreshes dropping the session under `persistSession: false`. The SDK handles automatic token refresh and restoration without storing passwords, and the existing Sign out flow removes the saved session. Reload-time staff checks and database permissions are unchanged. The duplicate audit reuses SDK storage/fallback behavior without adding a second session store.

**MY:** Verification — frontend tests ၉၆ ခု၊ database tests ၁၈ ခုနှင့် TypeScript/production build/compatibility guards အောင်မြင်သည်။ Network mock ဖြင့် actual Supabase client ကိုသုံးသော regression tests က app client အသစ်ပြန်ဖန်တီးသည့်အခါ session ပြန်ရခြင်း၊ password မသိမ်းခြင်းနှင့် Sign out နောက် client အသစ်တွင် session မရှိတော့ခြင်းကို စစ်သည်။ Browser visual/device QA မလုပ်ထားပါ။

**EN:** Verification passed: 96 frontend tests, 18 database tests and TypeScript/production build/compatibility guards. Regression tests use the actual configured Supabase client with mocked network responses to verify restoration in a fresh app client, absence of stored passwords and no session after sign-out followed by another fresh client. Browser visual/device QA was not performed.

## ၁၂။ Shared code နှင့် dead-code audit / Shared-code cleanup — 29 November 2026

**MY:** User သတ်မှတ်ထားသော DRY၊ Single Source of Truth၊ reusable UI၊ separation of concerns နှင့် duplicate audit အတိုင်း source imports/exports၊ repeated validation/blocks၊ CSS selectors၊ public images နှင့် permission/API owners ကို စစ်သည်။ Email နှင့် calendar-date validation ကို `src/lib/validation.ts` တစ်နေရာမှ သုံးစေပြီး Admin intake က မရှိသော calendar dates ကို လက်ခံနေမှုကို ပြင်သည်။ Pagination တွက်ချက်မှုကို `src/ui/pagination.ts` မှ application list၊ activity list နှင့် pagination controls သုံးခုလုံးက ပြန်သုံးသည်။ Admin language ordering ကို canonical language list မှ ယူပြီး translation callbacks ကို တည်ငြိမ်စေသည်။

**EN:** Audited source imports/exports, repeated validation/blocks, CSS selectors, public images and permission/API ownership against the requested five engineering rules. Email and calendar-date validation now share `src/lib/validation.ts`, fixing staff intake accepting impossible calendar dates. Application/activity lists and pagination controls share `src/ui/pagination.ts`. Admin language ordering comes from the canonical language list, and translation callbacks remain stable between language changes.

**MY:** မသုံးတော့သော application page အဟောင်း၏ CSS classes ၇ ခု၊ rules ၂၁ ခု၊ selector entries ၂၄ ခု (၁၀၅ လိုင်း) ကို ဖျက်သည်။ Module အပြင်တွင် မသုံးသော exports ၄ ခုကို private လုပ်ပြီး လက်ရှိလိုအပ်သော functions/types ကို ဆက်ထားသည်။ Phone digit counting ထပ်နေမှုကိုလည်း ပေါင်းသည်။ Shared Sidebar/Header/Table/Form/Loading/Menu၊ `policy.json` မှ permissions/transitions၊ `domain.ts` မှ API types နှင့် Supabase adapter/SQL boundary ကို စစ်ပြီး ဆက်သုံးသည်။ Runtime-generated tone/donut classes၊ အသုံးပြုနေသော public images၊ local-only demo နှင့် applied migrations ကို ထိန်းထားသည်။

**EN:** Removed seven obsolete application-page CSS classes across 21 rules and 24 selector entries (105 lines). Four exports without external consumers became private while retaining their required functions/types, and repeated phone digit counting was consolidated. Verified existing shared Sidebar/Header/Table/Form/Loading/Menu components, `policy.json` permissions/transitions, `domain.ts` API types and the Supabase adapter/SQL boundary. Retained runtime-generated tone/donut classes, referenced public images, the local-only demo and applied migrations.

**MY:** Verification — frontend tests ၉၈ ခုနှင့် database tests ၁၈ ခု၊ TypeScript၊ production build၊ policy drift၊ compatibility guards နှင့် diff check အောင်မြင်သည်။ Regression tests သည် pagination/filter navigation နှင့် invalid/leap-day intake ကို စစ်သည်။ Static analysis သည် references နှင့် repeated blocks ကိုသာ ကန့်သတ်စစ်နိုင်ပြီး semantic duplication အားလုံးမရှိကြောင်း သက်သေမဟုတ်ပါ။ Browser visual/device QA မလုပ်ထားပါ။

**EN:** Verification passed: 98 frontend tests, 18 database tests, TypeScript, production build, policy drift, compatibility guards and diff checks. Regression coverage exercises pagination/filter navigation and invalid/leap-day intake. Static analysis is bounded to references and repeated blocks, not proof that all semantic duplication is absent. Browser visual/device QA was not performed.

## ၁၃။ Public single-page navigation — 29 November 2026

**MY:** Public Home၊ Our society၊ Pariyatti၊ Visitor guide၊ Dhamma connections နှင့် Contact ကို continuous page တစ်ခုထဲတွင် ပြသည်။ Contact အပါအဝင် navigation links များသည် `/#section` သို့ scroll သွားပြီး အပေါ်ရှိ content နှင့် FAQ state မပျောက်တော့ပါ။ Legacy paths/aliases များက matching anchor သို့ redirect လုပ်သည်။ Section order၊ labels၊ titles နှင့် legacy routes ကို `src/content.ts` တစ်နေရာမှ ယူသည်။ Application နှင့် Admin ကို သီးသန့် routes အဖြစ် ဆက်ထားသည်။

**EN:** The public Home, society, Pariyatti, visitor guide, Dhamma connections and Contact sections now form one continuous page. Navigation scrolls to `/#section` anchors while retaining preceding content and FAQ state; legacy paths/aliases redirect to the matching anchor. Section order, labels, titles and legacy routes share `src/content.ts`. Application and Admin remain dedicated routes.

**MY:** Active menu သည် scroll position ကို လိုက်ပြီး sticky header အမြင့်အမှန်မှ scroll offset ယူသည်။ Optional ResizeObserver မရလျှင် viewport/language-change fallback ဆက်ရှိသည်။ Hash navigation က target ကို focus ပေးပြီး language ပြောင်းရုံဖြင့် focus/scroll မရွှေ့ပါ။ H1 တစ်ခုသာထားပြီး နောက် section introductions များကို H2 ဖြင့် ပြသည်။ Desktop/mobile navigation markup ကို ပြန်သုံးပြီး repeated Principles၊ FAQ preview နှင့် visit banners ကို တစ်နေရာစီသာထားသည်။ အရေးကြီး visitor note ကို full guide ထဲ ရွှေ့ပြီး မသုံးတော့သည့် preview CSS ကို ရှင်းသည်။

**EN:** Active navigation follows scroll position, and anchor spacing uses the measured sticky-header height with viewport/language fallbacks when ResizeObserver is unavailable. Hash navigation focuses its target; changing language alone preserves focus/scroll. One H1 introduces the page, with H2 section introductions. Desktop/mobile navigation shares one renderer; repeated Principles, FAQ previews and visit banners are consolidated. The visitor note moves into the full guide, and unused preview CSS is removed.

**MY:** Verification — frontend tests ၁၀၄ ခု၊ database tests ၁၈ ခုနှင့် production build/policy/compatibility checks အောင်မြင်သည်။ Contact navigation နောက် content DOM မပြောင်းခြင်း၊ repeat clicks၊ deep/legacy links၊ mobile drawer၊ active scroll state၊ header-height offsets၊ unique IDs၊ FAQ state နှင့် language/focus ကို စစ်သည်။ Browser access host မရသဖြင့် visual/device QA မလုပ်နိုင်ခဲ့ပါ။

**EN:** Verification passed: 104 frontend tests, 18 database tests and production build/policy/compatibility checks. Coverage includes DOM retention after Contact navigation, repeated clicks, deep/legacy links, mobile drawer behavior, active scroll state, header-height offsets, unique IDs, FAQ state and language/focus behavior. Browser access was unavailable, so visual/device QA was not performed.

## နောက်ဆုံးစစ်ဆေးမှုအထောက်အထား / Latest verification evidence

- **MY:** Palette batch တွင် frontend tests **၈၇ ခု** နှင့် database tests **၁၈ ခု** အောင်မြင်ခဲ့သည်။ Toolbar CSS batch တွင် production build၊ compatibility guard နှင့် generated toolbar rule ကို စစ်ပြီး အောင်မြင်ခဲ့သည်။ **EN:** The palette batch passed **87 frontend tests** and **18 database tests**. The toolbar CSS batch passed the production build, compatibility guard and generated toolbar-rule check.
- **MY:** ယခု documentation-only batch တွင် relative links/anchors၊ file paths၊ bilingual markers၊ UTF-8၊ Markdown formatting နှင့် diff ကို စစ်ပြီးဖြစ်သည်။ Application tests အသစ် run မလုပ်ထားပါ။ **EN:** This documentation-only batch verified relative links/anchors, file paths, bilingual markers, UTF-8, Markdown formatting and the diff. Application tests were not rerun.
- **MY:** Local routes၊ CSS နှင့် font stylesheet များကို ယခင် batch တွင် HTTP 200 ဖြင့် စစ်ထားသည်။ Hosted Supabase၊ real email delivery၊ တကယ့် iPhone/Safari visual QA နှင့် လက်ရှိ Production deployment Ready ဖြစ်မှုကို မအတည်ပြုရသေးပါ။ **EN:** Earlier batches verified HTTP 200 responses for local routes, CSS and font stylesheets. Hosted Supabase, real email delivery, physical iPhone/Safari visual QA and the current Production deployment's Ready state remain unverified.
