# Project History

ဤဖိုင်တွင် repository တစ်ခုလုံးအတွက် လိုက်နာရမည့် engineering rules နှင့် မူရင်း website ချိတ်ဆက်ရေးလမ်းညွှန်ကို ထိန်းသိမ်းထားသည်။ မူရင်းဖိုင်ကို `documentation/PROJECT_HISTORY.md` သို့ ရွှေ့ထားပြီး အကြောင်းအရာတူ history ဖိုင်အသစ် ထပ်မဖန်တီးဘဲ ဤဖိုင်ကိုသာ ဆက်လက်ပြင်ဆင်မည်။ လက်ရှိအခြေအနေနှင့် bilingual workflow အတွက် [documentation index](README.md) ကို ဖတ်ပါ။ အောက်ပါ chronological entries များသည် သက်ဆိုင်ရာအချိန်က မှတ်တမ်းများဖြစ်သည်။

**EN:** This file preserves the original repository rules, history and domain integration plan at `documentation/PROJECT_HISTORY.md`. Keep this single history file; use the [documentation index](README.md) for current state and bilingual workflow. Dated entries describe their historical state and may have been superseded by later decisions.

## Repository engineering rules

These rules apply to every change in this repository, including future batches.

### DRY — Don't Repeat Yourself

- Search for existing logic with `rg` before adding a function, validation rule, configuration value, or component.
- Reuse or extend an existing implementation. Extract genuinely repeated logic into a shared function or hook with a clear owner.
- Keep abstractions tied to actual reuse; avoid speculative frameworks and unrelated refactoring.

### Single Source of Truth

- Define each permission, API contract, and product configuration in one authoritative module. Consumers must import it rather than maintain their own copies.
- Existing owners: `src/content.ts` for society/contact/navigation content; `src/i18n.tsx` for supported languages; `src/locales/catalogue.ts` for shared translations; `src/palette.css` for the fixed monastery palette; and `src/application/schema.ts` for application fields and validation.
- Application translations belong in `src/application/messages.ts` and are accessed through `src/application/copy.ts`.
- Shared email and ISO calendar-date validation belongs in `src/lib/validation.ts`; the application worksheet and staff intake must reuse it. Language ordering comes from `src/i18n.tsx`, including admin translation rows.
- Public-section order, anchor destinations, legacy paths and navigation labels/titles belong in `src/content.ts`. `src/pages/SinglePage.tsx` renders those sections; `src/pages/useSectionNavigation.ts` owns scroll tracking and sticky-header offsets. Hash navigation must retain the other sections and their UI state. Application and Admin keep dedicated routes.
- Admin repository contracts/types belong in `src/admin/domain.ts`; role permissions and status transitions in `src/admin/policy.json`. `scripts/admin-policy.mjs` generates the corresponding initial SQL policy; builds reject drift. Database RLS and guarded RPCs enforce permissions independently of UI visibility. Admin feature copy belongs in `src/admin/copy.ts`; shared preferences remain owned by their existing providers.
- Responsive tables are owned by `src/ui/DataTable.tsx` and `src/ui/data-table.css`; applications and staff reuse the same rows at every viewport size. Shared loading UI lives in `src/ui/LoadingState.tsx`. Viewport bounds/subscriptions, legacy focus and page scroll locking live in `src/lib/browser.ts`; `src/ui/useViewportMetrics.ts` publishes the shared dialog-height variables. Admin shell layout and sidebar width are owned by `src/admin/admin.css`; header preference styling remains in `src/preferences.css`.
- List pagination bounds and page clamping belong in `src/ui/pagination.ts`; list slicing and pagination controls must use the same helper.
- Shared focus appearance belongs in `src/styles.css`. The `focus-visible` polyfill is loaded once by `src/main.tsx` for older Safari support; its data attributes distinguish pointer focus from keyboard/text-entry focus. Do not duplicate input-modality tracking or blur controls on click in individual components.
- Browser support targets are owned by `package.json` (`browserslist`). Vite's JavaScript/CSS builds and Autoprefixer must use that policy. Keep Tailwind on the 3.4 line while iOS 14.5/15 support is required; Tailwind 4's Safari 16.4 floor is incompatible with that policy. Shared native-API fallbacks live in `src/lib/browser.ts`.
- Use the single fixed palette for public, application and admin UI. Do not restore Light/Dark/Warm controls or device-theme overrides. Vite derives the browser chrome colour from `src/palette.css`; the production compatibility check rejects selectable theme rules and visible black surfaces, borders, overlays or shadows. Keep the existing font families.
- When a backend is introduced, establish shared request/response schemas and a canonical server permission policy before implementing consumers. Do not invent a second contract in UI components.

### Reusable UI components

- Reuse the shared header, footer, navigation, sidebar patterns, forms, tables, and loading states wherever applicable.
- Shared site components live in `src/components.tsx`; the language control lives in `src/Preferences.tsx` and uses `src/ui/PreferenceMenu.tsx` for selection. Language and account menus share `src/ui/DropdownMenu.tsx` for positioning, keyboard input, focus, and dismissal. The admin identity/actions live in `src/admin/AccountMenu.tsx`. Header control styling belongs only in `src/preferences.css`. Public/admin mobile navigation uses the shared left drawer in `src/ui/Modal.tsx` and `src/ui/modal.css`. Application-specific components belong in `src/application/`.
- Promote components to a shared location when multiple features need them. Keep feature-specific behavior with its feature.
- Preserve responsive layout, keyboard support, focus management, the fixed palette, and all supported languages when modifying shared UI.

### Separation of concerns

- Keep rendering and interaction in UI components; domain schemas and validation in their owning modules; and API communication in a dedicated service layer when added.
- Keep server authorization, security enforcement, database access, and migrations outside browser UI code. UI visibility is not authorization.
- Keep credentials in environment configuration, outside tracked source and frontend bundles.
- The current application worksheet is a frontend feature. It must not claim to send or approve an application without a real, verified submission integration. Applicant details and photos currently remain in page memory.

### Duplicate code audit for every batch

1. Search the existing repository for equivalent components, helpers, schemas, and configuration before implementing the batch.
2. Identify and reuse the authoritative implementation; check callers before extracting shared behavior.
3. After changes, inspect the diff for duplicated logic, hard-coded copies of shared values, and repeated UI patterns.
4. Run checks appropriate to the change. Functional TypeScript changes normally require `npm run build` and `npm test`. Documentation-only changes require a diff/format review rather than unrelated application tests.
5. Report changes, validation, and any remaining integration or verification limits accurately.

### Repository access

- This repository uses the `wzhtoo` GitHub account and SSH host alias `github.com-wzhtoo`.
- Origin: `git@github.com-wzhtoo:wzhtoo/paauksociety-org.git`.
- Keep account-specific Git/SSH overrides local to this repository; do not change other accounts or global settings.
- Never commit private SSH keys, credentials, `.env` secrets, generated builds, dependencies, or temporary QA files.

## မူရင်း paauksociety.org နှင့် ချိတ်ဆက်ရေးလမ်းညွှန်

ရေးသား/စစ်ဆေးသည့်နေ့ — **၂၀၂၆ နိုဝင်ဘာ ၂၈၊ Asia/Rangoon**။

ရည်ရွယ်ချက်မှာ ဆရာတော်ဘုရားကြီးအတွက် မေတ္တာဖြင့် တည်ဆောက်ထားသော website အသစ်ကို အသင်း၏ မူရင်း website နှင့် တာဝန်ရှိသူများ လက်ခံထိန်းသိမ်းနိုင်သည့်ပုံစံဖြင့် ချိတ်ဆက်နိုင်ရန် ဖြစ်သည်။

**ဤအပိုင်းသည် နောင်ဆောင်ရွက်ရန် လမ်းညွှန်ဖြစ်သည်။ ဤစာတမ်းရေးသည့်အဆင့်တွင် မူရင်း domain/DNS၊ hosting၊ WordPress၊ email၊ application portal သို့မဟုတ် database ကို ပြောင်းလဲထားခြင်း မရှိပါ။** DNS တန်ဖိုးများနှင့် dashboard စာသားများသည် ပြောင်းလဲနိုင်သဖြင့် အမှန်တကယ်လုပ်မည့်နေ့တွင် ပြန်စစ်ရမည်။

### ၁။ လက်ရှိအခြေအနေနှင့် အတည်ပြုနိုင်သည့်အချက်များ

| အကြောင်းအရာ | လက်ရှိအခြေအနေ |
| --- | --- |
| မူရင်း website | [paauksociety.org](https://paauksociety.org/) |
| အသစ်တည်ဆောက်ထားသော website | [paauksociety-org.vercel.app](https://paauksociety-org.vercel.app/) |
| အသစ်၏ source repository | [wzhtoo/paauksociety-org](https://github.com/wzhtoo/paauksociety-org) |
| အသစ်၏ နည်းပညာနှင့် လုပ်ဆောင်ချက်များ | [README.md](README.md) တွင် ဖော်ပြထားသည်။ |
| မူရင်း၏ နည်းပညာလက္ခဏာ | Public HTML တွင် `wp-content` နှင့် `wp-json` references တွေ့ရသဖြင့် WordPress အသုံးပြုထားကြောင်း ယူဆနိုင်သည်။ Admin/hosting access ဖြင့် ထပ်အတည်ပြုရန် လိုသည်။ |
| မူရင်း source repo | မူရင်း homepage တွင် GitHub repo link မတွေ့ရ။ Public search ဖြင့်လည်း မူရင်း repo ကို အတည်မပြုနိုင်သေးပါ။ Private repo၊ GitLab/Bitbucket သို့မဟုတ် Git မသုံးဘဲ hosting ပေါ်တင်ထားခြင်း ဖြစ်နိုင်သည်။ |
| Public nameserver စစ်ဆေးချက် | `ns9.hawkhost.com` နှင့် `ns10.hawkhost.com` တွေ့ရသည်။ ဤအချက်က registrar account သို့မဟုတ် hosting account ပိုင်ရှင်ကို အတည်မပြုပါ။ |
| Email DNS စစ်ဆေးချက် | မူရင်း domain ၏ MX target တွင် `paauksociety.org` ကို တွေ့ရသည်။ Root web address ပြောင်းလျှင် email delivery ကိုပါ ထိခိုက်နိုင်သဖြင့် အပိုင်း ၈ ပါ mail စစ်ဆေးချက်ကို ပြီးစီးမှ cutover လုပ်ရမည်။ |
| Application DNS စစ်ဆေးချက် | `apply.paauksociety.org` ၏ A record နှင့် root domain ၏ A record တွင် IP တူသည်ကို တွေ့ရသည်။ သီးခြား DNS record နှစ်ခုဖြစ်၍ root ပြောင်းခြင်းက apply ကို အလိုအလျောက်ပြောင်းမည်ဟု မယူဆရ။ Server အတွင်း dependency ကို မသိရသေးပါ။ |
| လက်ရှိ form | Frontend worksheet သာဖြစ်သည်။ Submit API၊ database သိမ်းဆည်းမှုနှင့် approval workflow မချိတ်ထားသေးပါ။ Official portal link ကို ဆက်အသုံးပြုထားသည်။ |

အထက်ပါ public website ဆိုင်ရာ အချက်များ၏ ရင်းမြစ်မှာ [မူရင်း homepage](https://paauksociety.org/) နှင့် စစ်ဆေးသည့်နေ့တွင် ပြုလုပ်ထားသော anonymous HTTP/DNS lookup များ ဖြစ်သည်။ Homepage footer ရှိ theme/provider credit သည် source repo ပိုင်ဆိုင်မှု သို့မဟုတ် လက်ရှိ administrator ဖြစ်ကြောင်း သက်သေမဟုတ်ပါ။ Public search တွင် မတွေ့ရခြင်းသည် repo မရှိကြောင်း အတည်ပြုချက်လည်း မဟုတ်ပါ။

**Domain ချိတ်ရန် မူရင်း repo မဖြစ်မနေ မလိုပါ။** လိုအပ်သည်မှာ domain/DNS ထိန်းချုပ်နိုင်သည့် တာဝန်ခံနှင့် ချိတ်ဆက်ခွင့် ဖြစ်သည်။ မူရင်း content၊ WordPress သို့မဟုတ် application system ပြုပြင်/ပြောင်းရွှေ့ရန်မှာ သက်ဆိုင်ရာ source၊ hosting နှင့် data access ကို ထပ်လိုအပ်နိုင်သည်။ `wzhtoo/paauksociety-org` ကို မူရင်း website ၏ repo ဟု မသတ်မှတ်ရ။

### ၂။ “ချိတ်ဆက်ခြင်း” အတွက် ရွေးချယ်စရာများ

| နည်းလမ်း | အသုံးပြုသူ မြင်ရမည့်ပုံစံ | လိုအပ်ချက် |
| --- | --- | --- |
| Link ထည့်ခြင်း | မူရင်း website မှ website အသစ်သို့ link နှိပ်ပြီး သွားမည်။ | မူရင်း content editor/admin က link ထည့်ပေးရမည်။ DNS မပြောင်းရ။ |
| Subdomain စမ်းသပ်ခြင်း | ဥပမာ `new.paauksociety.org` တွင် အသစ်ကိုကြည့်နိုင်ပြီး root တွင် မူရင်းကို ဆက်ကြည့်နိုင်မည်။ | အသုံးမပြုရသေးသော subdomain အမည်ကို တာဝန်ခံနှင့် ရွေးပြီး DNS record တစ်ခု ထည့်ရမည်။ ဤအမည်သည် အဆိုပြုချက်သာဖြစ်ပြီး ဖန်တီးမထားသေးပါ။ |
| Main website အစားထိုးခြင်း | `paauksociety.org` ကို ဖွင့်လျှင် Vercel ပေါ်ရှိ website အသစ် ပြမည်။ | Domain/DNS၊ email နှင့် မူရင်းဝန်ဆောင်မှုများ စစ်ပြီး launch အချိန်တွင် web records ပြောင်းရမည်။ |
| Content/API ချိတ်ခြင်း | အသစ်၏ UI တွင် မူရင်း CMS content သို့မဟုတ် application backend ကို အသုံးပြုမည်။ | သီးခြား integration လုပ်ငန်းဖြစ်သည်။ Domain ချိတ်ရုံဖြင့် အလိုအလျောက် မရပါ။ |

အကြံပြုလုပ်ငန်းစဉ်မှာ **Vercel link ဖြင့် သုံးသပ်ခြင်း → ခွင့်ပြုထားသော subdomain ဖြင့် စမ်းသပ်ခြင်း → content/form/email စစ်ဆေးခြင်း → main domain ပြောင်းခြင်း** ဖြစ်သည်။ Official application portal ကို မူရင်းတာဝန်ခံက ဆက်ထိန်းသိမ်းပြီး website အသစ်မှ link ဖြင့် ခေါ်သုံးခြင်းကို ပထမ launch အတွက် ရွေးချယ်နိုင်သည်။

### ၃။ မူရင်းတာဝန်ခံထံမှ ရယူရမည့်အချက်များ

ပထမဦးစွာ ဆရာတော်/အသင်းက တာဝန်ပေးထားသော website တာဝန်ခံကို ရှာဖွေပြီး အောက်ပါအချက်များကို အတည်ပြုမည်။ ကိုယ်တိုင် account password တောင်းယူခြင်းထက် invite သို့မဟုတ် တာဝန်ခံက DNS record ပြင်ပေးခြင်းကို အသုံးပြုနိုင်သည်။

| တောင်းဆို/အတည်ပြုရန် | အကြောင်းရင်း |
| --- | --- |
| အသင်းကိုယ်စား website launch လက်ခံမည့် တာဝန်ခံ | Content၊ branding၊ ဘာသာပြန်နှင့် launch အချိန်ကို ဆုံးဖြတ်ရန်။ |
| Domain registrar နှင့် DNS management တည်နေရာ | ဘယ် dashboard တွင် record ပြင်ရမည်၊ renewal ကို ဘယ်သူထိန်းမည်ကို သိရန်။ Registrar နှင့် DNS provider မတူနိုင်ပါ။ |
| Hosting provider၊ control panel နှင့် လက်ရှိ administrator | Backup၊ old website ပြန်ဖွင့်ခြင်းနှင့် application/mail dependency စစ်ရန်။ |
| မူရင်း GitHub/GitLab/Bitbucket repo ရှိမရှိ | ရှိလျှင် URL၊ branch၊ deployment နည်းလမ်းနှင့် သက်ဆိုင်ရာ access ကို ရယူရန်။ |
| Repo မရှိလျှင် source/files နှင့် database backup | WordPress theme/plugin/uploads နှင့် content ကို ပြန်ရယူနိုင်ရန်။ Repo တစ်ခုတည်းရှိခြင်းက database backup ရှိသည်ဟု မဆိုလိုပါ။ |
| `apply.paauksociety.org` တာဝန်ခံ | Application processing၊ login၊ email၊ photo storage၊ API ရှိမရှိကို သီးခြားသိရန်။ |
| Domain email အသုံးပြုမှု | Mailboxes၊ forwarding၊ SMTP၊ MX/SPF/DKIM/DMARC နှင့် root domain dependency စစ်ရန်။ |
| မူရင်း content/media နှင့် ဘာသာပြန်အတည်ပြုမှု | ဓာတ်ပုံ၊ အမှတ်တံဆိပ်၊ ညွှန်ကြားချက်နှင့် ဘာသာပြန်တို့ကို အသင်းက လက်ခံကြောင်း အတည်ပြုရန်။ |
| Search Console/analytics ရှိမရှိ | URL အဟောင်းများနှင့် ဝင်ရောက်မှုကို သိပြီး migration ပြီးနောက် နှိုင်းယှဉ်ရန်။ |

တာဝန်ခံထံ ဆက်သွယ်ရာတွင် အသုံးပြုနိုင်သည့်စာမူ — **ဤစာတမ်းထဲရှိ draft သာဖြစ်ပြီး ပို့ထားခြင်း မရှိပါ။**

> ဆရာတော်ဘုရားကြီးအတွက် မေတ္တာဖြင့် website အသစ်ကို တည်ဆောက်ထားပါသည်။ Preview မှာ https://paauksociety-org.vercel.app/ ဖြစ်ပြီး source repo မှာ https://github.com/wzhtoo/paauksociety-org ဖြစ်ပါသည်။ မူရင်း website နှင့် လျှောက်လွှာစနစ်ကို မထိခိုက်စေရန် subdomain ဖြင့် အရင်စမ်းသပ်ပြီးမှ main domain ချိတ်ဆက်လိုပါသည်။ လက်ရှိ domain/DNS၊ hosting၊ WordPress နှင့် apply portal တာဝန်ခံများ၊ မူရင်း repo ရှိမရှိ၊ backup နှင့် email စနစ်အသုံးပြုမှုတို့ကို သိလိုပါသည်။ ခွင့်ပြုသည့်နည်းလမ်းဖြင့် collaborator invite သို့မဟုတ် လိုအပ်သော DNS record ကို တာဝန်ခံက ထည့်ပေးနိုင်ပါသည်။

Private keys၊ passwords၊ database exports နှင့် applicant data ကို ဤ Markdown၊ public GitHub issue သို့မဟုတ် commit ထဲ မထည့်ရ။ လိုအပ်သော access ကို သက်ဆိုင်ရာ service ၏ access management ဖြင့် ပေးရမည်။

### ၄။ မူရင်း repo ရှိလျှင်/မရှိလျှင် လုပ်ဆောင်ပုံ

**Repo ရှိလျှင်**

1. Administrator ပေးသည့် URL နှင့် organization ကို အတည်ပြုပြီး read access ဖြင့် အရင်စစ်မည်။ မသိသော repo တစ်ခုကို နာမည်တူရုံဖြင့် official ဟု မယူဆရ။
2. README၊ deployment configuration၊ active branch နှင့် source structure ကို ဖတ်မည်။ Public website၊ WordPress theme နှင့် application backend တို့သည် repo တစ်ခုစီဖြစ်နိုင်သည်။
3. မူရင်း repo ကို သီးခြား directory တွင် clone လုပ်မည်။ လက်ရှိ React project ပေါ် ထပ်တင်ခြင်း၊ မူရင်း Git history ကို force push ဖြင့် အစားထိုးခြင်း မလုပ်ရ။
4. ပြန်သုံးနိုင်သည့် content၊ API contract နှင့် business rules ကို audit လုပ်ပြီး မည်သည့်နေရာကို authoritative source အဖြစ်ထားမည်ကို သတ်မှတ်မည်။
5. အသစ်၏ repo ကို ဆက်အသုံးပြုမည်လား၊ အသင်းပိုင် organization သို့ လွှဲမည်လားကို တာဝန်ခံနှင့် ဆုံးဖြတ်မည်။ ပြောင်းလျှင် Git remote နှင့် Vercel Git integration ကို ပြန်စစ်မည်။

**Repo မရှိလျှင်**

1. မူရင်း hosting administrator ထံမှ WordPress files နှင့် database ကို backup တစ်စုံအဖြစ် ရယူမည်။ Web page HTML download သာလုပ်ခြင်းသည် full backup မဟုတ်ပါ။
2. Original theme/plugin customizations ရှိလျှင် source ကို သီးခြားသိမ်းမည်။ Database၊ uploads နှင့် secrets ကို public repo ထဲ မတင်ရ။
3. လက်ရှိ React repo ကို website အသစ်၏ source အဖြစ် ဆက်သုံးနိုင်သည်။ မူရင်း repo မရှိခြင်းက domain ကို Vercel ချိတ်မရစေခြင်း မဟုတ်ပါ။
4. WordPress/PHP/database အစိတ်အပိုင်းများကို React static build အဖြစ် အလိုအလျောက် သယ်လာ၍မရပါ။ ဆက်လိုအပ်သည့် CMS/backend ကို သီးခြား hosting ဖြင့် ဆက်ထားရန် သို့မဟုတ် သီးခြား migration project အဖြစ် ဆောင်ရွက်ရန် လိုသည်။

### ၅။ ပြောင်းလဲမှုမတိုင်မီ backup နှင့် service စာရင်း

1. DNS provider မှ zone export ရလျှင် export ယူမည်။ မရလျှင် record **Name / Type / Value / Priority / TTL / proxy status** ကို screenshot နှင့် စာရင်းမှတ်မည်။ `@`၊ `www`၊ `apply`၊ MX၊ mail/SMTP၊ SPF/DKIM/DMARC၊ verification၊ CAA နှင့် အသုံးပြုနေသည့် wildcard records အားလုံး ပါဝင်ရမည်။ Public lookup တစ်ခုတည်းသည် zone စာရင်းအပြည့် မဟုတ်ပါ။
2. Hosting administrator က WordPress database၊ files၊ themes၊ plugins၊ uploads နှင့် server configuration ကို အချိန်နီးစပ်သော backup တစ်စုံအဖြစ် ယူမည်။ WordPress XML content export တစ်ခုတည်းကို full restore backup ဟု မသတ်မှတ်ရ။ [WordPress backup လမ်းညွှန်](https://developer.wordpress.org/advanced-administration/security/backup/)
3. Apply portal သည် သီးခြား system ဖြစ်လျှင် code၊ database၊ uploaded photos/documents နှင့် configuration ကို portal တာဝန်ခံက သီးခြား backup ယူမည်။ WordPress backup ထဲ ပါပြီးသားဟု မယူဆရ။
4. Backup ကို အသင်းပိုင် private storage တွင် access ကန့်သတ်၍ သိမ်းပြီး staging တွင် restore စမ်းသပ်မည်။ Public hosting folder သို့မဟုတ် Git repository ထဲ မထားရ။
5. အဟောင်းဆီ ပြန်သွားရန် old web DNS values၊ mail routing၊ hosting access၊ backup တည်နေရာနှင့် rollback လုပ်မည့်တာဝန်ခံကို မှတ်တမ်းတင်မည်။ ဤ public စာတမ်းတွင် secret values မရေးရ။
6. Old hosting ကို ချက်ချင်းပိတ်/ဖျက်မည်မဟုတ်ပါ။ Application၊ email သို့မဟုတ် CMS ဆက်အသုံးပြုနေသရွေ့ ဆက်ထိန်းသိမ်းရန် လိုသည်။

### ၆။ Website အသစ်ကို စမ်းသပ်ရန် ပြင်ဆင်ခြင်း

1. အသင်းတာဝန်ခံအား Vercel public link ဖြင့် page content၊ contact၊ application conditions နှင့် ဘာသာပြန်များကို သုံးသပ်စေမည်။ လက်ရှိ ဘာသာပြန်များကို official translation အဖြစ် လက်ခံပြီးသားဟု မယူဆရ။
2. Source configuration ကို [README.md](README.md) နှင့် တိုက်စစ်မည်။ Vercel project သည် `wzhtoo/paauksociety-org`၊ Production branch `main`၊ Framework `Vite`၊ Root `./`၊ Build `npm run build`၊ Output `dist` ဖြစ်ရမည်။
3. Release candidate code ကို ပြင်လျှင် အောက်ပါ checks ကို run ပြီး Vercel build အောင်မြင်ကြောင်း စစ်မည်။ Documentation-only update တွင် engineering rules အတိုင်း diff/format review လုပ်ရုံသာ လိုသည်။

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run build
```

4. Desktop/mobile၊ မြန်မာစာ၊ language selector၊ shared monastery palette၊ left menu၊ keyboard နှင့် form validation/print ကို စမ်းမည်။ Browser support policy ကို `package.json` ၏ `browserslist` မှသာ ယူမည်။ iPhone 7 အတွက် device ၏ iOS version ကို စစ်ပြီး တကယ့်ဖုန်းတွင်ပါ စမ်းမည်။ လက်ရှိ environment တွင် iPhone 7 device test မပြုလုပ်ရသေးပါ။
5. Form ထဲသို့ test data သာ ထည့်မည်။ ဤ worksheet သည် memory ထဲသာ သိမ်းပြီး reload/leave လုပ်လျှင် ပျောက်ကြောင်း၊ official portal သို့ သွားရောက်လျှောက်ထားရန် လိုကြောင်းကို ရှင်းလင်းစွာ ပြထားရမည်။
6. နောင် code ပြင်ဆင်မှုများကို branch/PR နှင့် Preview deployment တွင် အရင်စစ်ပြီးမှ `main` ထဲ merge မည်။ Production branch သို့ push/merge လုပ်ခြင်းက live deployment ကို trigger လုပ်နိုင်သည်။ [Vercel Git workflow](https://vercel.com/docs/git)

### ၇။ Subdomain ဖြင့် အရင်ချိတ်ပြီး စမ်းသပ်ခြင်း

ဥပမာအဖြစ် `new.paauksociety.org` ကို သုံးထားသည်။ တာဝန်ခံက အမည်အတည်ပြုပြီး ရှိပြီးသား service တစ်ခု မသုံးနေကြောင်း စစ်ရမည်။

1. Vercel dashboard → `paauksociety-org` project → **Settings → Domains → Add Existing / Add Domain** ကို ဖွင့်မည်။
2. အတည်ပြုထားသော subdomain ကို ထည့်ပြီး စမ်းသပ်မည့် deployment/environment နှင့် ချိတ်မည်။ လက်ရှိ production build ကို သုံးလျှင် public Vercel link နှင့် အတူတူသော build ဖြစ်ကြောင်း သိထားရမည်။
3. Vercel ပြသသော **record name၊ type၊ target** ကို ကူးယူမည်။ Subdomain အတွက် CNAME ညွှန်ကြားချက် ဖြစ်နိုင်သည်။ IP သို့မဟုတ် generic CNAME တန်ဖိုးကို blog ဟောင်းမှ ကူးမသုံးရ။ [Vercel domain ထည့်သွင်းခြင်း](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
4. လက်ရှိ authoritative DNS dashboard တွင် ထို subdomain အတွက် record ထည့်မည်။ Nameserver တစ်ခုလုံးပြောင်းရန် မလိုပါ။ Name field တွင် `new` သို့မဟုတ် full hostname ထည့်ရမည်ဆိုခြင်းကို DNS provider UI အတိုင်း လိုက်နာမည်။
5. Hostname တစ်ခုတည်းတွင် CNAME နှင့် အခြားမကိုက်ညီသော record မထပ်စေရန် စစ်မည်။ မသိသော ရှိပြီးသား record ကို မဖျက်ဘဲ တာဝန်ခံထံ စစ်မည်။ Root၊ `www`၊ `apply` နှင့် mail records ကို ဤအဆင့်တွင် မပြောင်းရ။
6. Domain ownership TXT verification ပြလျှင် Vercel ပေးသော name/value အတိအကျကို DNS တာဝန်ခံက ထည့်မည်။ Ownership verified ဖြစ်ခြင်းနှင့် website traffic အမှန်တကယ် Vercel သို့ ရောက်ခြင်းကို သီးခြားစစ်မည်။
7. Vercel တွင် DNS configuration valid ဖြစ်ပြီး HTTPS certificate အဆင်ပြေကြောင်း စစ်မည်။ Certificate သည် validation အောင်မြင်ပြီးမှ အသုံးပြုနိုင်သည်။ [Vercel SSL လမ်းညွှန်](https://vercel.com/docs/domains/working-with-ssl)
8. Subdomain မှ `/`၊ `/application`၊ `/faq`၊ `/contact` ကို address bar မှ တိုက်ရိုက်ဖွင့်ပြီး refresh လုပ်စမ်းမည်။ မူရင်း root website၊ apply portal နှင့် email ဆက်အလုပ်လုပ်ကြောင်းပါ စစ်မည်။
9. Review URL ကို search engine များတွင် official site အဖြစ် မတက်စေလိုလျှင် staging hostname/environment အတွက်သာ `noindex` ကို သတ်မှတ်မည်။ Access restriction လိုလျှင် သက်ဆိုင်ရာ protection ကို သီးခြားစဉ်းစားမည်။ `noindex` သည် login protection မဟုတ်ပါ။ Production launch တွင် staging ၏ `noindex` မပါသွားကြောင်း ပြန်စစ်မည်။

### ၈။ Main domain မပြောင်းမီ email နှင့် shared hosting dependency စစ်ခြင်း

**ဤ domain အတွက် အရေးကြီးသည့် စစ်ဆေးချက် — စစ်ဆေးသည့်နေ့တွင် MX target က `paauksociety.org` ဖြစ်သည်။** MX ကို မပြောင်းဘဲ `@` A record သာ Vercel သို့ ပြောင်းလိုက်လျှင်တောင် mail sender များသည် web hosting အသစ်၏ IP ဆီ mail ပို့ရန် ကြိုးစားနိုင်သည်။ “MX ကို မဖျက်ထားလို့ email အဆင်ပြေမည်” ဟု မယူဆရ။

1. Domain email mailbox/forwarder တကယ်သုံးမသုံးနှင့် လက်ရှိ mail server ဘယ်မှာရှိသလဲကို hosting/mail administrator ထံ အတည်ပြုမည်။ Website ပေါ်တွင် Gmail contact ပြထားခြင်းက domain email မရှိကြောင်း အတည်မပြုပါ။
2. MX target၊ `mail`/`smtp` hostnames၊ SPF ၏ `a`/`mx` dependency၊ DKIM၊ DMARC၊ webmail၊ mail client settings နှင့် TLS certificate ကို စာရင်းစစ်မည်။ Root A record နောက်လိုက်သည့် service တစ်ခုစီကို ရှာမည်။
3. Administrator က အတည်ပြုထားသော သီးခြား mail hostname/provider ဖြင့် mail routing ကို root website မှ လွတ်လပ်စွာ အလုပ်လုပ်အောင် အရင်ပြင်ဆင်မည်။ အမည်၊ IP နှင့် record အသစ်ကို မခန့်မှန်းရ။ Hosting provider က လိုအပ်သည့် values ကို ပေးရမည်။
4. Website root မပြောင်းခင် domain email အဝင်/အထွက်နှင့် application notification email ကို ခွင့်ပြုထားသော test account ဖြင့် စမ်းမည်။ အောင်မြင်မှုကို mail တာဝန်ခံက အတည်ပြုမည်။
5. `apply.paauksociety.org`၊ မူရင်း WordPress admin၊ scheduled jobs၊ SMTP scripts၊ absolute URLs၊ redirects နှင့် login cookies တို့က root hostname ကို မှီခိုနေမနေ backend administrator က စစ်မည်။ IP တူခြင်းတစ်ခုတည်းဖြင့် backend ချိတ်ဆက်ပုံကို မသိနိုင်ပါ။
6. ဆက်လိုအပ်သော CMS/admin ကို root ပြောင်းပြီးနောက် ဘယ်နေရာမှ ထိန်းမည်ကို staging/သီးခြား hostname ဖြင့် ပြင်ဆင်စမ်းသပ်ထားမည်။ Root သည် Vercel ကိုညွှန်းပြီးနောက် `/wp-admin` သည် မူရင်း server ကို အလိုအလျောက် မရောက်တော့ပါ။ CMS URL ရွှေ့လျှင် backup နှင့် content URL migration ကို သီးခြားပြုလုပ်မည်။ [WordPress migration လမ်းညွှန်](https://developer.wordpress.org/advanced-administration/upgrade/migrating/)

Vercel သည် domain mail hosting ကို အစားထိုးပေးခြင်း မဟုတ်ပါ။ Mail provider နှင့် DNS records ကို ဆက်ထိန်းရမည်။ [Vercel DNS နှင့် email records](https://vercel.com/docs/domains/managing-dns-records)

### ၉။ URL အဟောင်း၊ ဘာသာစကားနှင့် search engine အတွက် ပြင်ဆင်ခြင်း

အောက်ပါဇယားသည် source code စစ်ဆေးထားသော လက်ရှိ routing နှင့် နောင်လိုအပ်ချက်ကို ခွဲပြထားသည်။

| မူရင်း URL/path | လက်ရှိ website အသစ် | Launch မတိုင်မီ ဆောင်ရွက်ရန် |
| --- | --- | --- |
| `/` | Home ရှိသည်။ | Content နှင့် official domain metadata စစ်ရန်။ |
| `/application/` | Application worksheet ရှိသည်။ | Official submission နှင့် ကွာခြားမှုကို တာဝန်ခံက လက်ခံအတည်ပြုရန်။ |
| `/paliyati/` | `/paliyati` alias နှင့် `/pariyatti` ရှိသည်။ | Alias ဆက်ထားမည်လား၊ canonical URL သို့ permanent redirect မည်လား ဆုံးဖြတ်ရန်။ |
| `/contact-us/` | `/contact-us` alias နှင့် `/contact` ရှိသည်။ | Canonical URL ရွေးပြီး contact details စစ်ရန်။ |
| `/faq/` | Visitor guide ရှိသည်။ | Content တူညီမှုနှင့် အဟောင်းမှ link များ စစ်ရန်။ |
| `/my/` | တူညီသော language route မရှိသေးပါ။ | Myanmar URL မှ Myanmar content ဖွင့်နိုင်မည့် mapping ထည့်ရန်။ |
| `/zh/a-solemn-welcome-cn/` | တူညီသော language route မရှိသေးပါ။ | Chinese URL မှ သက်ဆိုင်ရာ Chinese content ဖွင့်နိုင်မည့် mapping ထည့်ရန်။ |
| `/wp-content/uploads/...`၊ PDF/media links | အဟောင်း media path အားလုံး မရွှေ့ရသေးပါ။ | အသုံးပြုနေသည့် file URL များကို inventory ယူပြီး file ဆက်ပေးခြင်း သို့မဟုတ် တိကျသော redirect ပြင်ဆင်ရန်။ |
| Feed၊ sitemap နှင့် အခြားအဟောင်း URLs | အဟောင်းနှင့် တူကြောင်း မစစ်ရသေးပါ။ | CMS sitemap၊ analytics နှင့် တာဝန်ခံစာရင်းမှ inventory အပြည့်ထုတ်ရန်။ |

1. အဟောင်း URLs ကို sitemap၊ content export၊ analytics နှင့် တာဝန်ခံ၏ စာရင်းမှ ထုတ်မည်။ Homepage menu ကိုသာကြည့်ပြီး စာမျက်နှာအားလုံးဟု မယူဆရ။
2. ရှိပြီးသား route aliases သည် HTTP permanent redirect ဖြစ်ပြီးသား မဟုတ်ပါ။ URL ပြောင်းမည်ဆိုလျှင် သက်ဆိုင်ရာ content ဆီသာ `301/308` redirect တပ်ပြီး query string နှင့် redirect loop ကို စမ်းမည်။ မတွေ့သော URL အားလုံးကို homepage ဆီ မပို့ရ။ [Google URL migration လမ်းညွှန်](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
3. ဘာသာစကားများသည် လက်ရှိ client-side preference ကို အသုံးပြုသည်။ URL အဟောင်းကို ထိန်းရန် language-aware routing/mapping ကို သီးခြားတည်ဆောက်ပြီးမှ တူညီသော experience ရကြောင်း စမ်းမည်။ `/my/` ကို homepage ဆီပို့ရုံဖြင့် Myanmar ရွေးပြီးသားဟု မယူဆရ။
4. Page တစ်ခုစီ၏ title၊ description၊ official absolute canonical URL၊ social sharing URL/image၊ sitemap နှင့် robots ကို ပြင်ဆင်မည်။ ဤ release တွင် production-domain canonical/sitemap နှင့် legacy language URL mapping ပြီးစီးထားကြောင်း မဆိုလိုပါ။
5. လက်ရှိ SPA fallback က unknown route ကို HTML `200` ဖြင့်ပြန်ပေးနိုင်သဖြင့် ဖျက်ထားသော pages/files အတွက် လိုအပ်သည့် HTTP `404/410` handling ကို launch audit တွင် စစ်မည်။ Client-side “not found” ပြခြင်းနှင့် server HTTP status ကို ခွဲစစ်ရမည်။
6. `vercel.json` ထဲ redirect များထည့်လျှင် ရှိပြီးသား SPA rewrite ကို ထိန်းထားပြီး duplicate rules မဖြစ်စေရ။ URL inventory ကို authoritative map တစ်ခုမှ စီမံမည်။ [Vercel redirects](https://vercel.com/docs/routing/redirects)
7. Custom domain launch ပြီးလျှင် Vercel public hostname ကို ဆက်ဖွင့်ထားပြီး official page canonical သတ်မှတ်မည်လား၊ hostname သီးသန့် redirect လုပ်မည်လား ဆုံးဖြတ်မည်။ Redirect ရွေးလျှင် preview URLs၊ `apply` နှင့် destination hostname ကို မဖမ်းမိစေဘဲ page path/query ကို ထိန်းရမည်။

### ၁၀။ Main domain ကို Vercel သို့ ပြောင်းခြင်း

ဤအဆင့်ကို content၊ backup၊ mail၊ application နှင့် URL mapping စစ်ဆေးမှုများ ပြီးစီးပြီး တာဝန်ခံက launch အချိန် အတည်ပြုပြီးမှ လုပ်မည်။ ဤစာတမ်းရေးသားခြင်းသည် domain ပြောင်းရန် လုပ်ဆောင်ပြီးသားဟု မဆိုလိုပါ။

1. အသုံးပြုမှုနည်းသော အချိန်ကို ရွေးပြီး DNS/hosting/application တာဝန်ခံများ ဆက်သွယ်နိုင်ကြောင်း စစ်မည်။ Old hosting နှင့် release rollback တို့ကို အသင့်ထားမည်။
2. Cutover မတိုင်မီ လက်ရှိ TTL အချိန်လုံလောက်အောင် စောပြီး provider ခွင့်ပြုသည့်အတွင်း web record TTL လျှော့နိုင်သည်။ TTL အသစ်သည် ယခင် cache များကို ချက်ချင်းမဖျက်ပါ။ DNS propagation ကြောင့် လူတိုင်းတစ်ချိန်တည်း website အသစ် မမြင်နိုင်ပါ။ [DNS propagation](https://vercel.com/docs/domains/working-with-dns)
3. Vercel project **Settings → Domains** တွင် `paauksociety.org` နှင့် `www.paauksociety.org` ကို ထည့်မည်။ ထို domain အတွက် dashboard ပေးသည့် current configuration ကိုသာ လိုက်နာမည်။
4. Primary URL ကို တာဝန်ခံနှင့် ရွေးမည်။ ဥပမာ `https://paauksociety.org` ကို primary ထားလျှင် `www` မှ primary သို့ redirect သတ်မှတ်မည်။ `www` ကို primary ရွေးလျှင် ပြောင်းပြန်သတ်မှတ်နိုင်သည်။ နှစ်ဘက်ပြန်လှည့်သော redirect မဖြစ်စေရ။ [Domain redirects](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)
5. Registrar transfer သို့မဟုတ် nameserver migration ကို ပထမ cutover နှင့် ပေါင်းမလုပ်ဘဲ လက်ရှိ DNS provider မှ website records ကိုသာ ပြောင်းခြင်းကို ရွေးမည်။ Nameserver ပြောင်းရန် သီးခြားအကြောင်းရှိလျှင် DNS zone အပြည့်၊ mail၊ DNSSEC နှင့် အခြား services ကိုပါ သီးခြား migration plan ဖြင့် ပြန်စစ်ရမည်။
6. DNS administrator က အောက်ပါရည်ရွယ်ချက်အတိုင်း **Vercel dashboard မှ အတိအကျရသော values** ကို ဖြည့်မည်။ ဤဇယားသည် copy/paste လုပ်ရန် DNS values မဟုတ်ပါ။

| Host | စစ်/ပြင်ရန် record | ဖြည့်ရမည့် value သို့မဟုတ် ဆောင်ရွက်ချက် |
| --- | --- | --- |
| `@` / root | Vercel ညွှန်သော A သို့မဟုတ် provider-supported configuration | Dashboard မှ ရသည့် value သာသုံးရန်။ Conflicting old A/AAAA ရှိမရှိ စစ်ရန်။ |
| `www` | Vercel ညွှန်သော CNAME/အခြား record | Dashboard အတိုင်း configure ပြီး ရွေးထားသော primary URL ဆီ redirect စမ်းရန်။ |
| Verification host | TXT၊ ပြသလာမှသာ | Vercel ညွှန်သော name/value အတိအကျ ထည့်ရန်။ |
| `apply` | လက်ရှိ portal ၏ သီးခြား record | အတည်ပြုထားသော portal server ကို ဆက်ညွှန်းရန်။ Root နောက်လိုက်သည့် alias ဖြစ်မဖြစ် စစ်ရန်။ |
| MX၊ mail/SMTP၊ SPF/DKIM/DMARC | Mail administrator အတည်ပြုပြီးသား records | အပိုင်း ၈ တွင် စမ်းပြီးသား mail routing ကို ထိန်းရန်။ Root အပေါ် မမှီခိုတော့ကြောင်း ပြန်စစ်ရန်။ |
| CAA/အခြား service records | လိုအပ်သည့်အခါသာ | Certificate issue ရှိလျှင် တာဝန်ခံနှင့် record ပိုင်ရှင်ကို စစ်ပြီးပြင်ရန်။ အားလုံးကို မဖျက်ရ။ |

7. Root တွင် old A/AAAA အများအပြားကျန်နေလျှင် resolver တချို့က old server ဆီရောက်နိုင်သည်။ Web hostname တစ်ခုချင်းစီအတွက် Vercel ညွှန်ကြားချက်နှင့် ကိုက်သော records သာကျန်ကြောင်း စစ်မည်။ Mail/API/အခြား host ၏ records ကို မရောဖျက်ရ။ [Vercel DNS troubleshooting](https://vercel.com/docs/domains/troubleshooting)
8. Vercel တွင် configuration valid နှင့် HTTPS ready ကို စောင့်စစ်မည်။ DNS၊ certificate validation၊ redirect နှင့် CAA issue များကို dashboard ပြသသည့်အတိုင်း ရှင်းမည်။
9. အကောင့်မဝင်ထားသော browser၊ Wi-Fi နှင့် mobile data တို့မှ root/`www` ကို စမ်းမည်။ Visitor က Vercel account မလိုဘဲ official production domain ကို ဖွင့်နိုင်ကြောင်း စစ်မည်။
10. Official portal login/application flow နှင့် notification email ကို တာဝန်ခံခွင့်ပြုထားသော test data ဖြင့် စမ်းပြီး domain email အဝင်/အထွက်ကို ထပ်စမ်းမည်။ Real application ကို မတော်တဆ မတင်ရ။
11. Domain ချိတ်ပြီးနောက် custom domain သည် production deployment ကို ပြသမည်။ နောင် `main` သို့ push တိုင်း live site ပြောင်းနိုင်သဖြင့် code release review ကို ဆက်ထိန်းမည်။

### ၁၁။ Application form ကို မူရင်း system နှင့် တကယ်ချိတ်လိုလျှင်

Domain ချိတ်ခြင်းနှင့် form data ချိတ်ခြင်းသည် သီးခြားအလုပ်နှစ်ခုဖြစ်သည်။ ဤအပိုင်းသည် နောင် integration အစီအစဉ်ဖြစ်ပြီး API ရှိကြောင်း သို့မဟုတ် အလုပ်လုပ်ပြီးသားကြောင်း အတည်မပြုပါ။

**ပထမ launch အတွက် ရွေးနိုင်သည့်နည်း — official portal ကို ဆက်အသုံးပြုခြင်း**

1. လက်ရှိ `src/content.ts` ရှိ authoritative application link မှ `https://apply.paauksociety.org/` ကိုသာ ခေါ်သုံးမည်။ UI အစိတ်အပိုင်းတိုင်းတွင် URL ကော်ပီမပွားရ။
2. Worksheet ကို preparation/review/print အဖြစ်သာ ရှင်းလင်းပြမည်။ အတည်ပြုချက်မရှိဘဲ “Submitted/Approved” ဟု မပြရ။
3. Official portal သို့ ရောက်ပြီးမှ data entry/submission လုပ်မည်။ Worksheet data ကို portal က အလိုအလျောက် လက်ခံနေသည်ဟု မယူဆရ။ Personal details ကို URL query string ဖြင့် မပို့ရ။

**နောင် UI အသစ်မှ submit တကယ်လုပ်လိုလျှင်**

1. Backend တာဝန်ခံထံမှ documented API သို့မဟုတ် သဘောတူညီထားသော integration နည်းလမ်း ရှိမရှိ စစ်မည်။ HTML form endpoint ကို ခန့်မှန်း POST လုပ်ခြင်း၊ database ကို browser မှ တိုက်ရိုက်ချိတ်ခြင်း မလုပ်ရ။
2. Field names/types၊ လိုအပ်ချက်များ၊ centre availability၊ photo rules၊ consent၊ duplicate submission၊ response/error format နှင့် status lifecycle ကို contract တစ်ခုတည်းတွင် သတ်မှတ်မည်။ Existing `src/application/schema.ts` နှင့် backend rules ကို audit လုပ်ပြီး authoritative contract ကို ဆုံးဖြတ်မည်။
3. API client/service layer၊ server-side validation၊ permissions၊ database/storage နှင့် UI ကို တာဝန်ခွဲမည်။ UI validation တစ်ခုတည်းကို security သို့မဟုတ် acceptance rule မထားရ။
4. Login/session၊ CSRF၊ ခွင့်ပြုမည့် origins/CORS၊ rate limits နှင့် secure uploads ကို backend နည်းလမ်းနှင့်အညီ စီမံမည်။ CORS က caller ၏ permission အစားမထိုးပါ။
5. Passport/NRC၊ ကျန်းမာရေးဆိုင်ရာအဖြေ၊ emergency contact နှင့် photo ကို ဘယ်သူကြည့်နိုင်မည်၊ ဘယ်မှာသိမ်းမည်၊ ဘယ်လောက်ကြာထားမည်၊ ဖျက်/ပြင်တောင်းဆိုလျှင် ဘယ်သူလုပ်မည်ကို အသင်းတာဝန်ခံက သတ်မှတ်မည်။ Test environment တွင် synthetic data သာသုံးမည်။
6. API secrets၊ mail credentials နှင့် database credentials ကို server environment မှသာ သုံးမည်။ `VITE_` prefix သည် browser bundle ထဲ ပေါ်နိုင်သော configuration ဖြစ်၍ secret မထည့်ရ။ [Vite environment variables](https://vite.dev/guide/env-and-mode)
7. Preview နှင့် Production endpoint/credentials ကို ခွဲပြီး Vercel environment ပြင်လျှင် သက်ဆိုင်ရာ deployment အသစ်ဖြင့် စမ်းမည်။ [Vercel environment variables](https://vercel.com/docs/environment-variables)
8. Submission အောင်မြင်ကြောင်း server acknowledgement/reference ရမှ success ပြမည်။ Network failure၊ retry၊ duplicate၊ file upload failure၊ notification နှင့် administrator review/approval ကို end-to-end စမ်းမည်။
9. Portal တာဝန်ခံက အတည်ပြုပြီးမှ real submission ကိုဖွင့်မည်။ Backend integration မရှိသေးလျှင် official portal link နည်းလမ်းကို ဆက်ထားမည်။

### ၁၂။ WordPress မှ content ကို ဆက်တင်ချင်လျှင်

အသင်းတာဝန်ခံက WordPress admin မှ စာမျက်နှာ/သတင်းများ ဆက်ရေးလိုလျှင် **WordPress ကို CMS အဖြစ်ဆက်ထားပြီး React frontend က content ယူသည့်နည်း** ကို သီးခြားရွေးနိုင်သည်။ WordPress REST API သည် content ကို JSON ဖြင့် အသုံးပြုနိုင်သော်လည်း မူရင်း site ၏ endpoint access၊ custom fields နှင့် translation setup ကို စမ်းသပ်ပြီးမှ ချိတ်ရမည်။ [WordPress REST API](https://developer.wordpress.org/rest-api/)

1. Static repository content နှင့် CMS content တို့အနက် page/field တစ်ခုချင်းစီ၏ source of truth ကို ရွေးမည်။ တစ်နေရာပြင်ပြီး နောက်တစ်နေရာမပြင်မိသည့် content နှစ်စုံ မထားရ။
2. CMS ကို သီးခြား hostname တွင် လိုအပ်လျှင် ခွင့်ပြုထားသော hostname၊ WordPress site URLs၊ media URLs၊ HTTPS၊ access နှင့် backups ကို ပြင်ဆင်စမ်းသပ်မည်။
3. Public content ကိုသာ API/build fetch ဖြင့် ယူမည်။ Drafts၊ administrator data နှင့် applicant records ကို public content endpoint ထဲ မပါစေရ။ Admin credentials ကို browser ထဲ မပေးရ။
4. Shared data adapter ဖြင့် fields/translation ကို map လုပ်ပြီး API မရသည့်အချိန် loading၊ error နှင့် last-known content/caching ကို စီမံမည်။
5. Build-time content ယူလျှင် CMS publish ပြီးနောက် rebuild ဖြစ်မည့် workflow ကို သတ်မှတ်မည်။ Runtime ယူလျှင် cache refresh နှင့် CMS မရသည့်အချိန် behavior ကို စမ်းမည်။

ဤနည်းကို မရွေးလျှင် လက်ရှိ repository-based content workflow ကို ဆက်သုံးနိုင်သည်။ Domain ချိတ်ရန်အတွက် CMS integration ကို မဖြစ်မနေ အရင်လုပ်ရန် မလိုပါ။

### ၁၃။ Launch စမ်းသပ်ချက်နှင့် rollback

**Launch လက်ခံရန် စစ်ဆေးစာရင်း — မပြီးသေးသည့်အဆင့်များကို ပြီးစီးပြီးသားဟု မမှတ်ရ။**

- [ ] တာဝန်ခံက content၊ photos၊ ဘာသာပြန်နှင့် official branding ကို လက်ခံထားသည်။
- [ ] Root/`www` HTTPS၊ ရွေးထားသော primary domain နှင့် redirect အလုပ်လုပ်သည်။
- [ ] Desktop/mobile၊ တကယ့် iPhone 7၊ language/palette/left menu နှင့် form review/print စမ်းထားသည်။
- [ ] Direct page links/refresh၊ အဟောင်း URLs၊ language URLs နှင့် media/download links မပျက်ပါ။
- [ ] Production တွင် staging `noindex` မကျန်၊ canonical/sitemap/robots ကို စစ်ထားသည်။
- [ ] Official apply portal၊ test login/submission နှင့် notification ကို portal တာဝန်ခံ စမ်းထားသည်။
- [ ] Domain email အဝင်/အထွက်နှင့် root DNS dependency ကို mail တာဝန်ခံ အတည်ပြုထားသည်။
- [ ] Backup restore စမ်းထားပြီး old DNS values၊ hosting နှင့် rollback တာဝန်ခံ အသင့်ရှိသည်။
- [ ] Visitors သည် Vercel account မလိုဘဲ official domain ဖွင့်နိုင်သည်။
- [ ] Launch အချိန်၊ release commit၊ ပြောင်းသည့် records နှင့် စမ်းသပ်ချက်အဖြေများကို private operations record တွင် မှတ်ထားသည်။

**အဆင်မပြေလျှင် ပြန်ပြောင်းပုံ**

1. Frontend release တစ်ခုတည်း ချို့ယွင်းလျှင် Vercel ၏ စမ်းပြီးသား deployment သို့ rollback လုပ်မည်၊ သို့မဟုတ် Git revert ဖြင့် fix release ပြန်တင်မည်။ Domain/mail ပြဿနာကို frontend rollback ဖြင့်သာ ပြန်ကောင်းမည်ဟု မယူဆရ။
2. Domain cutover ပြဿနာဖြစ်လျှင် DNS တာဝန်ခံက backup ထဲမှ သက်ဆိုင်ရာ **web record** အဟောင်းများကို ပြန်ထားပြီး root/`www` routing စမ်းမည်။ DNS cache ကြောင့် အချိန်ယူနိုင်သည်။
3. Mail သို့မဟုတ် apply dependency ပြဿနာရှိလျှင် သက်ဆိုင်ရာ တာဝန်ခံက service routing/configuration ကို စမ်းပြီးသားအစီအစဉ်အတိုင်း ပြန်ထားမည်။ DNS zone အားလုံးကို မစစ်ဘဲ restore ချခြင်း မလုပ်ရ။
4. Apply portal တွင် real submissions ဆက်ဝင်နေပါက database အဟောင်းကို အပေါ်မှ restore ချမည်မဟုတ်ပါ။ New records မပျောက်အောင် backend တာဝန်ခံက သီးခြားစီမံရမည်။
5. အကြောင်းရင်းနှင့် ပြန်ပြင်မည့်အချက်ကို မှတ်ပြီး staging တွင် ပြန်စမ်းကာ တာဝန်ခံနှင့် launch အချိန် ပြန်ရွေးမည်။

### ၁၄။ လွှဲပြောင်းထိန်းသိမ်းခြင်းနှင့် ဆက်လက်လုပ်ငန်းများ

1. အသင်းက ဆက်ထိန်းနိုင်မည့် GitHub owner/organization၊ Vercel owner/team နှင့် domain renewal တာဝန်ခံကို သတ်မှတ်မည်။ Contributor တစ်ဦး၏ personal account တစ်ခုတည်းပေါ် အားလုံး မမှီခိုစေရန် backup administrator နှင့် recovery နည်းလမ်းကို စီမံမည်။
2. Repo/project ownership ပြောင်းလိုလျှင် service တစ်ခုစီ၏ transfer လုပ်ငန်းစဉ်၊ permissions နှင့် လက်ရှိ plan အခြေအနေကို အဲဒီအချိန်တွင် စစ်ပြီးမှ လွှဲမည်။ Domain ချိတ်ရုံဖြင့် GitHub/Vercel/domain account ပိုင်ဆိုင်မှု အလိုအလျောက် မပြောင်းပါ။
3. Content ပြင်ဆင်သူနှင့် code release လုပ်သူကို ခွဲပြီး အမှားတွေ့ပါက ဘယ်သူ့ထံ ဆက်သွယ်ရမည်ကို handover တွင် ရေးမည်။ Credential/recovery အချက်များကို public history ထဲ မထည့်ရ။
4. Domain renewal၊ hosting/mail/CMS စရိတ်၊ HTTPS၊ broken links၊ application status နှင့် backups ကို ဘယ်သူ ဘယ်အချိန် စစ်မည်ကို သတ်မှတ်မည်။ Old hosting ကိုပိတ်မည်ဆိုလျှင် mail/app/CMS dependency လုံးဝမကျန်ကြောင်း စစ်ပြီးမှ ပိတ်မည်။
5. နောင် batch တိုင်းတွင် ဤဖိုင်၏ DRY၊ Single Source of Truth၊ reusable components၊ separation of concerns နှင့် duplicate audit rules ကို ဆက်လိုက်နာမည်။

ဤစာတမ်းရေးသည့်အချိန်တွင် ဆက်လိုအပ်နေသည့်အရာများမှာ **မူရင်းတာဝန်ခံအတည်ပြုမှု၊ repo ရှိမရှိနှင့် access၊ DNS/hosting/email dependency အတည်ပြုမှု၊ backup/restore၊ legacy URL/SEO ပြင်ဆင်မှုနှင့် launch စမ်းသပ်မှု** တို့ဖြစ်သည်။ Subdomain/main domain ချိတ်ဆက်ခြင်း၊ API submission integration နှင့် account ownership လွှဲပြောင်းခြင်းတို့ကို မဆောင်ရွက်ရသေးပါ။

## Admin panel branch — ၂၀၂၆ နိုဝင်ဘာ ၂၈

အသုံးပြုသူ၏ တောင်းဆိုချက်အရ `feat/admin-panel` branch ကို ခွဲ၍ လက်ရှိ theme နှင့် ကိုက်ညီသော staff header/sidebar/footer၊ dashboard၊ application review/notes/manual intake/CSV၊ meditation centre management၊ scoped staff permissions နှင့် automatic activity log ကို ထည့်ထားသည်။ Main branch သို့ merge မလုပ်ထားပါ။

Backend ရွေးချယ်မှုမှာ နောက်ဆုံးအသုံးပြုသူအတည်ပြုချက်အရ **Supabase** ဖြစ်သည်။ Neon/Render သို့ code migration မပြုလုပ်ထားပါ။ အသုံးပြုသူတွင် Supabase project မရှိသေးသဖြင့် project ဖန်တီးခြင်းမှ live activation အထိ [Supabase setup လမ်းညွှန်](../supabase/README.md) တွင် အဆင့်ဆင့်ရေးထားသည်။

Demo နှင့် live persistence ကို repository interface တစ်ခုတည်းမှ ခွဲထားသည်။ Demo သည် memory-only synthetic data ဖြစ်ပြီး live sign-in သည် configuration နှင့် active staff identity လိုသည်။ RLS/guarded SQL functions က centre scope၊ status transitions၊ optimistic revisions၊ capacity နှင့် audit ကို server ဘက်မှ စစ်သည်။ Roles/statuses ကို shared policy source မှ generate လုပ်ထားသည်။ UI သည် shared preferences၊ application field definitions နှင့် reusable form/table/modal patterns ကို ပြန်သုံးထားသည်။

Public worksheet နှင့် မူရင်း official portal ကို database အသစ်သို့ အလိုအလျောက် ချိတ်ထားခြင်း မရှိပါ။ Live project provisioning၊ real credentials/email flow၊ device/visual browser QA နှင့် official portal integration တို့သည် သီးခြားအတည်ပြုရန် ကျန်ရှိသည်။ Setup အဆင့်များ၊ API/schema owners နှင့် လက်ရှိ feature limits အတွက် အထက်ပါ setup guide ကို authoritative reference အဖြစ် အသုံးပြုမည်။

ဤ batch တွင် `npm.cmd test` မှ frontend/existing-feature tests ၇၃ ခုနှင့် PostgreSQL WASM database tests ၁၈ ခု စုစုပေါင်း **၉၁ ခု** အောင်မြင်သည်။ `npm.cmd run build` မှ TypeScript၊ shared policy consistency နှင့် older-browser artifact checks အောင်မြင်သည်။ Local `/admin/demo` HTTP response ကို စစ်ထားပြီး browser host မရသောကြောင့် visual/device QA ပြီးစီးကြောင်း မဆိုလိုပါ။

## Admin mobile compatibility — ၂၀၂၆ နိုဝင်ဘာ ၂၈

အသုံးပြုသူပေးသော mobile screenshot နှင့် iPhone 7/old browser လိုအပ်ချက်အရ `feat/admin-panel` branch တွင် mobile shell ကို full-width grid အဖြစ် ပြင်ထားသည်။ Desktop sidebar အတွက် space ကို desktop breakpoint မှသာ သတ်မှတ်ပြီး sidebar width ကို CSS variable တစ်ခုတည်းမှ ယူသည်။ Main layout နှင့် nested grids တွင် content အလျားကြောင့် viewport ကျယ်ထွက်ခြင်းကို လျှော့ချရန် `minmax(0, 1fr)`/`min-width: 0` containment ကို အသုံးပြုထားသည်။

Application နှင့် staff table များသည် shared `DataTable` မှ တူညီသော semantic rows ကို render လုပ်ပြီး ဖုန်းအရွယ်တွင် labels ပါသော cards အဖြစ် ပြသည်။ Mobile ထပ်တူစာရင်းတစ်စုံ ထပ်မထားပါ။ Header controls၊ actions နှင့် forms တွင် touch target နှင့် စာလုံးအရွယ်ကို ပြင်ထားသည်။ Menu သည် ဘယ်ဘက် drawer အဖြစ် ဖွင့်ပြီး ပြန်ပိတ်ချိန် page scroll/focus ကို ပြန်ထားသည်။

Safari keyboard/address-bar အပြောင်းအလဲအတွက် Visual Viewport ရှိလျှင် အသုံးပြုပြီး မရှိလျှင် `innerWidth`/`innerHeight` သို့ fallback လုပ်သည်။ Modal၊ navigation drawer၊ shared loading state နှင့် preference menu တို့က တူညီသော helpers ကို ပြန်သုံးသည်။ Browser support target ကို `package.json` မှသာ ဆက်စီမံပြီး iOS Safari 14.5+၊ iOS 15 သုံးထားသော iPhone 7 ကို ရည်မှန်းထားသည်။ အဟောင်း iOS releases အားလုံးကို ထောက်ပံ့သည်ဟု မဆိုလိုပါ။

Build artifact guard တွင် admin full-width layout၊ mobile card rules နှင့် keyboard viewport fallback မပျောက်စေရန် စစ်ဆေးမှု ထပ်ထည့်ထားသည်။ UI/API/backend/security/database တာဝန်ခွဲထားမှုနှင့် shared permission/status policy ကို ဆက်ထိန်းထားသည်။ တကယ့် iPhone 7/Safari သို့မဟုတ် visual browser QA ကို ဤ environment တွင် မပြုလုပ်နိုင်သေးပါ။ Manual စမ်းရန် matrix ကို [Supabase/Admin လမ်းညွှန်](../supabase/README.md) တွင် ဖော်ပြထားသည်။

Verification — frontend tests **၈၈ ခု** နှင့် database tests **၁၈ ခု** စုစုပေါင်း **၁၀၆ ခု** အောင်မြင်သည်။ Production build၊ compiled CSS/compatibility guard၊ duplicate CSS owner audit နှင့် documentation link checks အောင်မြင်သည်။ Dev server မှ HTML အပြင် main/admin/shared UI CSS နှင့် font stylesheet ကိုပါ HTTP 200 ဖြင့် ရရှိကြောင်း စစ်ထားသည်။

## Pointer focus appearance — ၂၀၂၆ နိုဝင်ဘာ ၂၈

အသုံးပြုသူပြသသော theme button နှင့် FAQ row တို့ကို click/tap လုပ်ပြီးနောက် အပြင်ဘောင်ကျန်နေခြင်းမှာ shared `:focus` rule ကြောင့် ဖြစ်သည်။ Mouse/touch focus အတွက် outline ကို ဖျောက်ပြီး keyboard navigation နှင့် text-entry focus ကို ဆက်ပြထားသည်။ iOS Safari 14.5 အတွက် native `:focus-visible` selector တစ်ခုတည်းကို မမှီခိုဘဲ [WICG focus-visible polyfill](https://github.com/WICG/focus-visible) နှင့် React class updates ကြောင့် မပျောက်လွယ်သော data attributes ကို သုံးထားသည်။ Control ကို click တိုင်း `blur()` လုပ်ခြင်း မသုံးပါ။

Theme selection၊ FAQ click၊ keyboard menu focus restoration၊ touch နှင့် text field focus regression checks ထည့်ထားသည်။ Frontend tests **၉၃ ခု** နှင့် database tests **၁၈ ခု** စုစုပေါင်း **၁၁၁ ခု**၊ production build နှင့် compiled focus/compatibility guards အောင်မြင်သည်။ Dev entry၊ focus runtime၊ CSS နှင့် font stylesheet များ HTTP 200 ဖြင့် load ရကြောင်း စစ်ထားသည်။ တကယ့် iPhone/Safari visual QA ပြုလုပ်ပြီးသားဟု မဆိုလိုပါ။

## Fixed monastery palette နှင့် left mobile navigation — ၂၀၂၆ နိုဝင်ဘာ ၂၈

အသုံးပြုသူ၏ နောက်ဆုံးဆုံးဖြတ်ချက်အရ ယခင် Light/Dark/Warm ရွေးချယ်မှုကို ဖယ်ရှား၍ Main၊ Application နှင့် Admin အားလုံးကို ဆင်စွယ်ရောင်၊ သဲရောင်၊ ရွှေညိုရောင်နှင့် မြေညိုရောင် accents ပါသော palette တစ်မျိုးတည်းသို့ ပြောင်းထားသည်။ Font families နှင့် ဘာသာစကား ၆ မျိုးကို ဆက်ထိန်းထားသည်။ ယခင် theme state/provider၊ pre-paint theme script၊ saved-theme/device-theme logic၊ theme CSS နှင့် မသုံးတော့သည့် translation keys တို့ကို ဖယ်ရှားထားသည်။ ဤဆုံးဖြတ်ချက်သည် အထက်ပါ chronological history ထဲရှိ theme ရွေးချယ်မှုများကို အစားထိုးသည်။

- Colour tokens အားလုံး၏ owner သည် `src/palette.css` ဖြစ်သည်။ Header/footer၊ hero/page intro၊ form၊ sidebar၊ table/cards၊ status badges၊ admin login နှင့် dialog တို့က ယင်း tokens များကို ပြန်သုံးသည်။ UI background၊ border၊ overlay နှင့် shadow တို့တွင် အနက်/အနက်နီးပါးအရောင်ကို မသုံးပါ။ မူရင်းဓာတ်ပုံများကို ဆက်အသုံးပြုသည်။ Browser chrome colour ကို Vite က palette မှ ယူသည်။
- Main/Admin mobile hamburger နှစ်ခုလုံးသည် header ၏ ဘယ်ဘက်တွင်ရှိပြီး `src/ui/Modal.tsx`/`src/ui/modal.css` ရှိ left drawer တစ်ခုတည်းကို ပြန်သုံးသည်။ Escape၊ focus trapping/restoration၊ scroll locking နှင့် older-browser viewport fallback များကို ဆက်သုံးသည်။ Language selector သည် ညာဘက်တွင်ရှိပြီး touch targets များ 44px အနည်းဆုံး ရှိသည်။
- Duplicate audit တွင် shared modal CSS ကို admin stylesheet ထဲမှ ထုတ်၍ public/admin သို့ ပြန်သုံးထားပြီး theme-only helper/rules နှင့် ထပ်နေသော header dimensions များကို ဖယ်ထားသည်။ Permissions၊ API contracts နှင့် database logic များကို UI palette မှ သီးခြားစီ ထိန်းထားသည်။
- Verification: Frontend tests **၈၇ ခု** နှင့် database tests **၁၈ ခု**၊ စုစုပေါင်း **၁၀၅ ခု** အောင်မြင်သည်။ Theme-only tests များကို ဖယ်ပြီး saved-dark preference မသက်ရောက်ခြင်း၊ ဘယ်ဘက် drawer၊ navigation/scroll/focus regression checks များကို ထည့်ထားသည်။ Production build နှင့် compiled CSS/polyfill checks အောင်မြင်သည်။ Fixed palette၊ browser chrome colour နှင့် black surface/overlay/shadow မဝင်လာစေရန် build guard ထည့်ထားသည်။ Local public/admin routes၊ CSS နှင့် font stylesheet များ HTTP 200 ဖြင့် load ရသည်။

Browser access host မရသောကြောင့် screenshot/pixel layout QA နှင့် တကယ့် iPhone 7/Safari စမ်းသပ်မှု မပြုလုပ်နိုင်သေးပါ။ Browser support target ကို `package.json` ရှိ policy အတိုင်း ဆက်ထိန်းထားသည်။ ပြင်ဆင်ချက်များသည် `feat/admin-panel` branch အတွက်ဖြစ်သည်။

## Vercel Toolbar button — ၂၀၂၆ နိုဝင်ဘာ ၂၈

အသုံးပြုသူပြသသော floating button သည် Vercel က ထည့်သည့် Toolbar ဖြစ်ပြီး repository တွင် toolbar package/component မရှိကြောင်း duplicate audit ဖြင့် စစ်ထားသည်။ Main/Admin နှစ်ခုလုံးတွင် မပေါ်စေရန် `src/styles.css` တစ်နေရာတည်း၌ `vercel-live-feedback` host element ကို ဖျောက်ထားသည်။ Host အမည်ကို Vercel ၏ feedback script နှင့် တိုက်စစ်ထားသည်။ Production build/compatibility checks နှင့် generated CSS rule စစ်ဆေးမှု အောင်မြင်သည်။

Platform setting ကို ပိတ်ရန် Vercel API မှ project ဖတ်ရာတွင် HTTP 403 ရသဖြင့် account/project settings မပြောင်းထားပါ။ Dashboard ရှိ **Settings → General → Vercel Toolbar** တွင် Preview/Production နှစ်ခုလုံး **Off** လုပ်နိုင်သည့် [official လမ်းညွှန်](https://vercel.com/docs/vercel-toolbar/managing-toolbar#enable-or-disable-the-toolbar-project-wide) ကို README တွင် ထည့်ထားသည်။ CSS ပြင်ဆင်ချက်သည် deployment အသစ်တွင် သက်ရောက်မည်။

## Bilingual documentation နှင့် Codex handoff — ၂၀၂၆ နိုဝင်ဘာ ၂၈

**MY:** အသုံးပြုသူ၏ တောင်းဆိုချက်အရ မူရင်း history ကို `documentation/PROJECT_HISTORY.md` သို့ ရွှေ့ပြီး root/history နှစ်စုံ မထားပါ။ [Documentation index](README.md) မှ bilingual implementation log၊ workflow၊ roadmap နှင့် Codex handoff ကို ဆက်ဖတ်နိုင်သည်။ Root README နှင့် Supabase guide links ကိုလည်း ပြန်ညှိထားသည်။

**EN:** Moved the original history to `documentation/PROJECT_HISTORY.md` at the user's request, keeping one history file. The [documentation index](README.md) links the bilingual implementation log, workflow, roadmap and Codex handoff. Updated root README and Supabase guide links.

**MY:** Git fetch မှ `7569931` တွင် Admin PR #1 ကို `main` ထဲ merge ဝင်ထားကြောင်း အတည်ပြုပြီး `docs/bilingual-workflow` branch ကို ယင်း main မှ ခွဲထားသည်။ Supabase/live intake၊ device QA၊ operations နှင့် official domain အဆင့်များကို လုပ်ဆောင်ရန်ကျန်ကြောင်း roadmap တွင် ရေးထားသည်။ Codex ပြန်စရန် explicit file-reading prompt ပါဝင်ပြီး Markdown folder အားလုံး အလိုအလျောက် load ဖြစ်မည်ဟု မဆိုလိုပါ။

**EN:** Git fetch confirmed that Admin PR #1 merged into `main` at `7569931`; `docs/bilingual-workflow` branches from that main. The roadmap marks Supabase/live intake, device QA, operations and official-domain work as pending. The Codex handoff includes an explicit file-reading prompt without assuming that all Markdown files load automatically.

**MY:** ဤ batch သည် documentation-only ဖြစ်သည်။ Relative links/anchors၊ file paths၊ bilingual markers၊ UTF-8၊ Markdown formatting နှင့် diff ကို စစ်ထားပြီး application tests အသစ် run မလုပ်ထားပါ။ Runtime/database/DNS configuration ကို မပြောင်းထားပါ။

**EN:** This batch changes documentation only. Verified relative links/anchors, file paths, bilingual markers, UTF-8, Markdown formatting and the diff; application tests were not rerun. Runtime, database and DNS configuration are unchanged.
