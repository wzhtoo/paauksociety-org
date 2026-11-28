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

## နောက်ဆုံးစစ်ဆေးမှုအထောက်အထား / Latest verification evidence

- **MY:** Palette batch တွင် frontend tests **၈၇ ခု** နှင့် database tests **၁၈ ခု** အောင်မြင်ခဲ့သည်။ Toolbar CSS batch တွင် production build၊ compatibility guard နှင့် generated toolbar rule ကို စစ်ပြီး အောင်မြင်ခဲ့သည်။ **EN:** The palette batch passed **87 frontend tests** and **18 database tests**. The toolbar CSS batch passed the production build, compatibility guard and generated toolbar-rule check.
- **MY:** ယခု documentation-only batch တွင် relative links/anchors၊ file paths၊ bilingual markers၊ UTF-8၊ Markdown formatting နှင့် diff ကို စစ်ပြီးဖြစ်သည်။ Application tests အသစ် run မလုပ်ထားပါ။ **EN:** This documentation-only batch verified relative links/anchors, file paths, bilingual markers, UTF-8, Markdown formatting and the diff. Application tests were not rerun.
- **MY:** Local routes၊ CSS နှင့် font stylesheet များကို ယခင် batch တွင် HTTP 200 ဖြင့် စစ်ထားသည်။ Hosted Supabase၊ real email delivery၊ တကယ့် iPhone/Safari visual QA နှင့် လက်ရှိ Production deployment Ready ဖြစ်မှုကို မအတည်ပြုရသေးပါ။ **EN:** Earlier batches verified HTTP 200 responses for local routes, CSS and font stylesheets. Hosted Supabase, real email delivery, physical iPhone/Safari visual QA and the current Production deployment's Ready state remain unverified.
