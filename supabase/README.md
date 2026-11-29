# Admin panel — Supabase setup

ဤလမ်းညွှန်သည် repository ရှိ Admin panel ကို Supabase ဖြင့် ချိတ်ဆက်ရန် ဖြစ်သည်။ လက်ရှိ activation နှင့် ဆက်စစ်ရန်ကျန်သည့်အချက်များကို [roadmap](../documentation/ROADMAP.md) တွင် မှတ်ထားသည်။ နမူနာကို `npm run dev` ဖြင့် local development server ၏ `/admin/demo` တွင်သာ စမ်းနိုင်သည်။ Production/Preview release builds တွင် demo ကို ပိတ်ထားသည်။ Bilingual workflow နှင့် နောက်လုပ်ငန်းများအတွက် [documentation index](../documentation/README.md) ကို ကြည့်ပါ။

## ၁။ အသုံးပြုနိုင်သည့်စာမျက်နှာများ

| URL                       | လုပ်ဆောင်ချက်                                                                      |
| ------------------------- | ------------------------------------------------------------------------------ |
| `/admin`                  | Live staff login နှင့် dashboard                                                  |
| `/admin/demo`             | Local development တွင်သာ ရသော memory-only နမူနာ dashboard                        |
| `/admin/applications`     | Search၊ status/centre filter၊ sorting၊ pagination၊ CSV export နှင့် manual intake |
| `/admin/applications/:id` | Application dossier၊ status/centre ပြောင်းခြင်းနှင့် internal notes                 |
| `/admin/centres`          | ရိပ်သာအသစ်ထည့်/ပြင်၊ capacity နှင့် admissions active/paused စီမံခြင်း                     |
| `/admin/team`             | ရှိပြီးသား staff account များ၏ role၊ ရိပ်သာ assignment နှင့် access suspension         |
| `/admin/activity`         | Database က အလိုအလျောက်ရေးသည့် activity log                                          |
| `/admin/reset-password`   | Password recovery link မှ စကားဝှက်အသစ် သတ်မှတ်ခြင်း                                    |

Local demo တွင် live URLs နေရာ၌ `/admin/demo/...` ကို အသုံးပြုသည်။ Demo ရှိ အမည်၊ ရိပ်သာခွဲ၊ capacities၊ email နှင့် phone တို့သည် **သရုပ်ပြဒေတာ** များသာဖြစ်သည်။ အမှန်တကယ်သော affiliation/အရေအတွက်ဟု မယူဆရ။ Demo ပြင်ဆင်ချက်များသည် page မှထွက်ခြင်း၊ reload လုပ်ခြင်းဖြင့် ပျောက်မည်။ Sample repository သည် release bundle ထဲ မပါဘဲ Production/Preview ရှိ `/admin/demo/...` links များသည် `/admin` သို့ ပြန်ညွှန်သည်။ Production database သို့ demo records မကူးသွားပါ။

## ၂။ Supabase project ဖန်တီးခြင်း

1. [Supabase dashboard](https://supabase.com/dashboard) တွင် ကိုယ်ပိုင်အကောင့်ဖြင့် ဝင်ပါ။ အသင်းက ဆက်ထိန်းနိုင်မည့် organization/owner ကို ရွေးပါ။
2. **New project** မှ project တစ်ခုဖန်တီးပါ။ ဥပမာ project name `paauk-admin` ဟု ပေးနိုင်သည်။ Database password ကို ကိုယ်တိုင်သတ်မှတ်ပြီး private password manager တွင် သိမ်းပါ။ GitHub သို့ မတင်ပါနှင့်။
3. အသုံးပြုသူများနှင့် သင့်လျော်သည့် region/plan ကို dashboard မှ ရွေးပါ။ လက်ရှိ account ၏ limits နှင့် billing ကို ထိုနေရာတွင် စစ်ပါ။ ဤ repo သည် project ဖန်တီးခြင်း သို့မဟုတ် paid subscription ဝယ်ခြင်းကို လုပ်မထားပါ။
4. Project အဆင်သင့်ဖြစ်သောအခါ **Project URL** နှင့် browser အသုံးပြုနိုင်သော **Publishable key** ကို API/Connect settings မှ ရယူပါ။ `sb_publishable_...` key ကို ဦးစားပေးပါ။ Legacy `anon` key အသုံးပြုသည့် project များတွင်လည်း ဤ browser configuration အတွက် သုံးနိုင်သည်။ `service_role` သို့မဟုတ် secret key ကို frontend ထဲ မထည့်ရ။ [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)

## ၃။ Database tables နှင့် permissions ထည့်ခြင်း

Fresh project ၏ **SQL Editor → New query** တွင် အောက်ပါဖိုင်များကို အစဉ်အတိုင်း တစ်ဖိုင်စီ ကူးထည့်ပြီး Run လုပ်ပါ။ ဖိုင်တစ်ဖိုင်လုံးထည့်ရမည်။

1. [202611280001_admin_policy.sql](migrations/202611280001_admin_policy.sql)
2. [202611280002_admin_workspace.sql](migrations/202611280002_admin_workspace.sql)

ဖိုင်တစ်ခုစီသည် transaction ဖြင့် ပြုလုပ်သည်။ Error ဖြစ်လျှင် အကြောင်းရင်းကို အရင်စစ်ပါ။ အောင်မြင်ပြီးသား migration ကို ထပ် run မလုပ်ပါနှင့်။ အသုံးပြုပြီးသား database တွင် tables/drop/reset လုပ်၍ အသစ်စခြင်း မလုပ်ရ။ Supabase CLI migration workflow ရှိလျှင် ထို workflow ဖြင့် ဤ migration များကို apply လုပ်နိုင်သည်။

ဤ migration များတွင် **demo data နှင့် default password မပါပါ**။ Tables များမှာ `admin_centres`၊ `admin_staff`၊ `admin_applications`၊ `admin_application_notes` နှင့် `admin_audit` ဖြစ်သည်။ RLS ကို table အားလုံးတွင် ဖွင့်ထားပြီး browser မှ direct insert/update/delete ကို မပေးထားပါ။ Mutations ကို permission စစ်သော RPC များကသာ လုပ်ဆောင်သည်။ [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Database functions](https://supabase.com/docs/guides/database/functions)

## ၄။ ပထမ administrator account ပြင်ဆင်ခြင်း

1. Supabase dashboard ၏ **Authentication → Users** မှ staff account တစ်ခု ဖန်တီးပါ။ Login email ကို ကိုယ့်အီးမေးလ်အဖြစ် ရွေးပြီး password ကို ကိုယ်တိုင်သတ်မှတ်ပါ။ Dashboard က email confirmation လို/မလို ပြသသည့်အတိုင်း အကောင့်အသက်ဝင်ကြောင်း စစ်ပါ။ Public website တွင် admin sign-up form မရှိပါ။
2. [bootstrap.sql](bootstrap.sql) ကို SQL Editor တွင် ဖွင့်ပါ။ `REPLACE_WITH_YOUR_ADMIN_EMAIL` ကို ယခုဖန်တီးထားသော email ဖြင့် အစားထိုးပါ။ လိုအပ်လျှင် `Society Administrator` ဆိုသော display name ကိုလည်း မိမိအမည်ဖြင့် ပြင်နိုင်သည်။
3. Private SQL Editor တွင် Run လုပ်ပါ။ Password ကို SQL ထဲ ထည့်ရန် မလိုပါ။ Email ပြင်ထားသော copy ကို public repo ထဲ ပြန်မတင်ပါနှင့်။
4. ဤ helper သည် ပထမ active administrator မရှိသေးသည့်အချိန်အတွက်သာ ဖြစ်သည်။ Administrator ရှိပြီးလျှင် **Team & access** ကို အသုံးပြုပါ။ မည်သူမဆို role ကို ကိုယ်တိုင်တိုးမြှင့်နိုင်သည့် public bootstrap endpoint မရှိပါ။

Staff account ဖန်တီးခြင်းသည် authentication အဆင့်ဖြစ်ပြီး role/centre access သည် `admin_staff` မှ သီးခြားဆုံးဖြတ်သည်။ အကောင့်ရှိရုံဖြင့် application records မဖတ်နိုင်ပါ။

## ၅။ ကိုယ့်စက်တွင် ချိတ်ဆက်စမ်းသပ်ခြင်း

1. Repository root ရှိ [.env.example](../.env.example) ကို `.env.local` အဖြစ် ကူးပါ။ ရှိပြီးသား `.env.local` ကို overwrite မလုပ်ပါနှင့်။
2. မိမိ project ၏ တန်ဖိုးနှစ်ခု ဖြည့်ပါ။

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

3. Dev server ကို ပြန်စပါ။ Windows PowerShell တွင် —

```powershell
npm.cmd install
npm.cmd run dev
```

4. `http://127.0.0.1:5180/admin` သို့ ဝင်ပြီး အထက်က staff email/password ဖြင့် login လုပ်ပါ။ Port သည် `5180` ဖြစ်သည်။
5. Dashboard တွင် live records မရှိသေးသောကြောင့် `0` ပြမည်။ ယင်းသည် မှန်ကန်သော အခြေအနေဖြစ်ပြီး demo records ကို live data အဖြစ် မတင်ပေးပါ။
6. **Meditation centres → Add centre** မှ ရိပ်သာအမှန်၏ အချက်အလက်ကို တာဝန်ခံအတည်ပြုချက်အတိုင်း ဖြည့်ပါ။ ပြီးလျှင် **Applications → New application** မှ synthetic test record ဖြင့် အရင်စမ်းပါ။

`VITE_` တန်ဖိုးများသည် frontend bundle တွင် ပါဝင်နိုင်သော configuration ဖြစ်သည်။ Publishable key သည် database password မဟုတ်ပါ။ Data access ကို staff identity နှင့် database RLS က ထိန်းချုပ်သည်။ Database password၊ `service_role` နှင့် secret keys ကို `.env.local` ၏ browser variables ထဲ မထည့်ရ။ [Vite env variables](https://vite.dev/guide/env-and-mode)

## ၆။ Password recovery နှင့် staff onboarding

1. Supabase Authentication URL configuration တွင် ကိုယ့် live frontend URL ကို စစ်ပြီး အမှန်တကယ်အသုံးပြုမည့် reset URL များကို allowlist ထည့်ပါ။ ဥပမာ —

```text
http://127.0.0.1:5180/admin/reset-password
https://YOUR_ACTUAL_PREVIEW_HOST/admin/reset-password
https://paauksociety-org.vercel.app/admin/reset-password
```

2. `YOUR_ACTUAL_PREVIEW_HOST` ကို လက်တွေ့ရရှိထားသော preview hostname ဖြင့် အစားထိုးပါ။ စမ်းမည့် deployment တွင် Admin code ပါဝင်ကြောင်းနှင့် Ready ဖြစ်ကြောင်း စစ်ပါ။ Official custom domain ရှိလာလျှင် ၎င်း၏ reset URL ကိုပါ ထည့်ပါ။
3. Password recovery email များအတွက် Supabase ၏ email provider/SMTP နှင့် template settings ကို မိမိ project အတိုင်း configure လုပ်ပါ။ Test inbox သို့ reset link ရောက်ကြောင်း စမ်းပြီးမှ staff များကို သုံးစေပါ။ Password recovery ကို frontend code ရှိရုံဖြင့် email delivery အောင်မြင်ပြီးသားဟု မယူဆရ။ [Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls), [Password-based auth](https://supabase.com/docs/guides/auth/passwords)
4. နောက်ထပ် staff အတွက် Authentication dashboard မှ account အရင်ဖန်တီး/ဖိတ်ခေါ်ပါ။ Admin panel ၏ **Team & access → Add staff access** တွင် ထို account email၊ role နှင့် assigned centres ကို ထည့်ပါ။ ဤ button က authentication account သို့မဟုတ် invitation email အသစ်ကို အလိုအလျောက် မဖန်တီးပါ။
5. Public sign-ups မလိုအပ်လျှင် project ၏ authentication settings တွင် ပိတ်ပါ။ Staff roles ကို `user_metadata` ထဲ မသတ်မှတ်ရ။ Database profile မှသာ ယူသည်။

## ၇။ Roles နှင့် စီမံပုံ

| Role           | လုပ်ဆောင်နိုင်သည့်အရာ                                                       |
| -------------- | ------------------------------------------------------------------- |
| Administrator  | ရိပ်သာအားလုံး၊ လျှောက်လွှာများ၊ ရိပ်သာအသစ်၊ settings၊ staff access နှင့် activity |
| Centre manager | Assigned centres ၏ လျှောက်လွှာများ၊ ရိပ်သာ settings/capacity နှင့် activity  |
| Reviewer       | Assigned centres ၏ application review/notes နှင့် activity             |

Administrator က ကိုယ့် account ၏ role/access ကို ဤ panel မှ ကိုယ်တိုင်ပြောင်း၍ မရပါ။ အခြား administrator တစ်ဦးကို တာဝန်ပေးရမည်။ Staff suspension/assignment ပြောင်းလဲမှုများကို နောက် API request မှစပြီး database က စစ်သည်။ UI ကိုဖျောက်ထားရုံကို security အဖြစ် မသုံးပါ။

## ၈။ Vercel Preview တွင် အသုံးပြုခြင်း

1. Vercel project ၏ **Settings → Environment Variables** တွင် အထက်ပါ `VITE_SUPABASE_URL` နှင့် `VITE_SUPABASE_PUBLISHABLE_KEY` ကို ထည့်ပါ။ ယခု branch ကို စမ်းရန် **Preview** environment ကို သတ်မှတ်ပါ။ Live production အတွက် သီးခြား project/database သုံးလိုလျှင် environment values ကို ခွဲပါ။
2. Environment variables မပြင်မီ ရှိပြီးသား values ရှိမရှိ စစ်ပါ။ Values အသစ်ထည့်ပြီးနောက် ဤ branch ၏ Preview deployment ကို Redeploy လုပ်ပါ။ Vite build က build time တွင် values ကို ယူသည်။
3. Preview URL မှ `/admin`၊ `/admin/applications`၊ `/admin/centres` ကို တိုက်ရိုက်ဖွင့်/refresh လုပ်စမ်းပါ။ Admin SPA rewrite သည် ရှိပြီးသား `vercel.json` ကိုပဲ အသုံးပြုသည်။
4. Preview/Production release builds တွင် Login ၏ demo ခလုတ် မပေါ်ဘဲ `/admin/demo` နှင့် nested links များသည် `/admin` သို့ ပြန်သွားရမည်။ `npm run dev` ၏ local demo ကသာ နမူနာဒေတာဖြင့် အလုပ်လုပ်ရမည်။ Live account နှင့် database သို့ ပေါင်းမသွားရ။
5. Application/centre ပြင်ဆင်ချက်ကို သိမ်းပြီး page reload နောက်တွင် live database မှ ပြန်ရကြောင်း စမ်းပါ။ Supabase Auth က session ကို browser storage တွင် သိမ်းပြီး လိုအပ်သည့်အခါ token refresh လုပ်သဖြင့် refresh/reopen နောက်တွင် valid session ဖြင့် ဆက်ဝင်နိုင်သည်။ Password ကို မသိမ်းပါ။ Sign out က သိမ်းထားသော session ကို ဖျက်ပြီး reload နောက်တွင်လည်း login ပြန်လိုသည်။ Browser storage ကို ပိတ်ထားလျှင် SDK က memory fallback ကို သုံးသဖြင့် reload လုပ်သောအခါ login ပြန်လိုနိုင်သည်။ Shared computer များတွင် Sign out ကို အသုံးပြုပါ။
6. Branch ကို စစ်ဆေးပြီးမှ `main` ထဲ merge လုပ်ပါ။ ယခုအဆင့်တွင် `main` ထဲ မပေါင်းထားပါ။ Production deployment အတွက် **Production** env variables နှင့် reset URLs ကို သီးခြားစစ်ရမည်။ [Supabase React setup](https://supabase.com/docs/guides/auth/quickstarts/react), [Vercel env variables](https://vercel.com/docs/environment-variables)

## ၉။ လျှောက်လွှာ workflow

1. Manual intake ဖြင့် application တင်လျှင် `New` အဖြစ် စတင်သည်။ `In review` သို့ အရင်ပြောင်းပြီးမှ approve/waitlist/decline ဆုံးဖြတ်နိုင်သည်။ Available transitions ကို detail drawer ၏ status selector က ပြသည်။
2. `Approved`/`Checked in` သည် တစ်ပြိုင်တည်းနေထိုင်နိုင်ဦးရေအဖြစ် တွက်သည်။ Stay interval သည် **arrival ပါဝင်၊ departure မပါဝင်** ဖြစ်သည်။ တစ်ဦးထွက်သည့်နေ့တွင် နောက်တစ်ဦး လက်ခံနိုင်သည်။
3. Database က centre တစ်ခုစီအတွက် reservation/capacity ပြောင်းမှုများကို transaction lock ဖြင့် စီမံသည်။ နေရာမလုံလောက်လျှင် approve လုပ်၍မရပါ။ Capacity လျှော့ချရာတွင်လည်း အတည်ပြုထားသော future reservations ထက် မလျှော့နိုင်ပါ။
4. Admissions ကို Paused လုပ်လျှင် applications/stays မဖျက်ပါ။ Intake နှင့် confirmed reservation အသစ်များကို တားသည်။ ရှိပြီးသား confirmed stay တွင် notes ထပ်ရေးနိုင်သည်။
5. Decline/Cancel လုပ်လျှင် reason note အနည်းဆုံး ၃ လုံးလိုသည်။ Notes အများဆုံး စာလုံး ၂,၀၀၀ ဖြစ်သည်။ Checked-in/completed record ကို ရိပ်သာအခြားတစ်ခုသို့ မရွှေ့နိုင်ပါ။
6. လူနှစ်ဦးက record တစ်ခုတည်းကို ပြင်လျှင် revision မကိုက်သော update ကို ငြင်းသည်။ Refresh လုပ်ပြီး လတ်တလောအချက်အလက်ကို အရင်ဖတ်ပါ။
7. CSV သည် လက်ရှိ filtered applications ကိုသာ export လုပ်သည်။ Identity number၊ health details နှင့် internal notes မပါပါ။ CSV ထဲတွင် personal contact information ပါနိုင်သဖြင့် တာဝန်ရှိသူက လိုအပ်သည့်အချိန်တွင်သာ ထုတ်ယူ/မျှဝေရမည်။
8. Database audit သည် automatic နှင့် client မှ edit/delete မရပါ။ Record ကို ခွင့်ပြုထားသော staff ကသာ သက်ဆိုင်ရာ scope အတွင်း ဖတ်နိုင်သည်။

## ၁၀။ လက်ရှိချိတ်မထားသေးသည့်အရာများ

- မူရင်း `apply.paauksociety.org` မှ application များကို အလိုအလျောက် import မလုပ်ပါ။ မူရင်း backend/API access နှင့် field contract ကို အတည်ပြုပြီးမှ သီးခြား integration လုပ်ရမည်။
- Public `/application` worksheet သည် မူလအတိုင်း memory-only preparation form ဖြစ်သည်။ ဤ branch ကြောင့် browser မှ database သို့ anonymous submission ခွင့်မပေးထားပါ။
- Applicant photo/document storage နှင့် uploads၊ applicant-facing login/status tracking၊ application decision email နှင့် background notifications မပါသေးပါ။ UI က အီးမေးလ်ပို့ပြီး/official portal သို့ submit ပြီးကြောင်း မပြပါ။
- Primary navigation၊ statuses၊ role labels နှင့် common admin controls တွင် ဘာသာစကားခြောက်မျိုး ရှိသည်။ Additional explanatory copy သည် English/Myanmar fallback ကို သုံးနိုင်သည်။ Official translations များကို အသင်းတာဝန်ခံနှင့် သုံးသပ်ရန် လိုသည်။
- Scoped records ကို API batches ဖြင့် ဖတ်ပြီး list search/sort/pagination ကို browser တွင် လုပ်သည်။ Volume ကြီးလာလျှင် server-side list queries/aggregate endpoints ကို ထပ်စီမံရမည်။ Realtime sync အစား Refresh ဖြင့် ဒေတာအသစ်ကို ဖတ်သည်။
- Live Supabase၊ auth email delivery၊ တကယ့် concurrency clients နှင့် real iPhone 7 ကို ဤ environment မှ စမ်းသပ်မထားသေးပါ။ Browser preview host မရသောကြောင့် visual screenshot QA လည်း မလုပ်နိုင်သေးပါ။

## ၁၁။ Engineering နှင့် verification

- Shared repository contract နှင့် types — `src/admin/domain.ts`။
- Role permissions/status transitions — `src/admin/policy.json`။ Generated SQL ကို လက်ဖြင့် မပြင်ရ။ `npm.cmd run admin:policy` ဖြင့် generate လုပ်ပြီး build က source နှင့် တူညီကြောင်း စစ်သည်။
- UI နှင့် persistence ခွဲထားသော repository adapters — `src/admin/demo.ts` နှင့် `src/admin/supabase.ts`။
- Shared form/table/pagination/status/loading/error handling — `src/admin/components.tsx`၊ `src/admin/context.tsx` နှင့် reusable focus-managed `src/ui/Modal.tsx`။ Language သည် ရှိပြီးသား control/provider ကို ပြန်သုံးသည်။ Public/Admin တို့သည် `src/palette.css` ရှိ palette တစ်မျိုးတည်းကို အသုံးပြုပြီး theme ရွေးချယ်ရန် မရှိပါ။
- `npm.cmd test` သည် existing/frontend tests နှင့် actual SQL migrations ကို PostgreSQL WASM တွင် စမ်းသည့် database tests ကို run သည်။ Local SQL tests က Supabase JWT boundary ကို simulate လုပ်သဖြင့် hosted integration test အစား မထိုးပါ။
- `npm.cmd run build` သည် policy consistency၊ TypeScript၊ production assets နှင့် older-browser CSS/polyfill checks ကို စစ်သည်။
- Migration များ production တွင် apply လုပ်ပြီးနောက် အဟောင်း migrations ကို ပြန်ရေးပြီး rerun မလုပ်ရ။ Policy ပြောင်းလျှင် source/baseline ကို update လုပ်ပြီး ရှိပြီးသား database အတွက် သီးခြား **incremental migration** တစ်ခု ထည့်ရမည်။ Applicant records ကို reset မလုပ်ရ။

## ၁၂။ Mobile နှင့် iPhone 7 စမ်းသပ်ရန်

Browser support version များအတွက် [README browser policy](../README.md#browser-compatibility) နှင့် `package.json` ၏ `browserslist` ကို ကြည့်ပါ။ iPhone 7 တွင် iOS 15/Safari ကို ရည်မှန်းထားသည်။ Dev mode ထက် production build ကို actual device ပေါ်တွင် စမ်းခြင်းက deployed code ၏ polyfills နှင့် CSS transforms ကို ပိုမှန်ကန်စွာ စစ်နိုင်သည်။

Mobile view တွင် application/staff table တစ်ခုတည်းကို cards ပုံစံပြောင်းပြသည်။ Shared UI နှင့် browser fallback owners ကို [PROJECT_HISTORY.md](../documentation/PROJECT_HISTORY.md) တွင် မှတ်ထားသည်။ CSS အကျယ်ကို တင်းကျပ်စွာ ချုံ့ခြင်း သို့မဟုတ် browser zoom ပိတ်ခြင်း မသုံးပါ။

| အရွယ်/အခြေအနေ | လက်တွေ့စမ်းရန် |
| --- | --- |
| 320px၊ 375 × 667၊ 414px portrait | ဘေးသို့ page တစ်ခုလုံး မချဲ့ထွက်ခြင်း၊ dashboard/card စာသားမပျောက်ခြင်း၊ header controls အရွယ်နှင့် လုပ်ဆောင်ချက်များ။ |
| iPhone 7 landscape | Menu နှင့် detail drawer အတွင်း scroll လုပ်၍ footer/actions ထိ ရောက်ခြင်း။ |
| Myanmar နှင့် အခြားဘာသာစကားများ | Labels၊ အမည်/အီးမေးလ်အရှည်၊ status နှင့် header alignment ကို shared ivory/sand/gold/clay palette ပေါ်တွင် စစ်ရန်။ |
| Form field ကို focus လုပ်၍ keyboard ပေါ်လာချိန် | Input စာလုံး 16px နှင့် အထက်ရှိခြင်း၊ modal အတွင်း Save/Cancel ကို scroll ဖြင့် ရောက်နိုင်ခြင်း၊ keyboard ပိတ်လျှင် အမြင့်ပြန်မှန်ခြင်း။ |
| Menu/detail ဖွင့်ပြီး ပိတ်ခြင်း | နောက်ခံ page မရွေ့ခြင်း၊ Escape/Close/link navigation ဖြင့် scroll နှင့် keyboard focus ပြန်မှန်ခြင်း။ |
| Desktop/tablet နှင့် browser zoom | Desktop table နှင့် sidebar ပြန်ပေါ်ခြင်း၊ mobile/desktop ပြောင်းချိန် navigation drawer မကျန်ခြင်း၊ user zoom သုံးနိုင်ခြင်း။ |

Automated checks သည် viewport API မရှိခြင်း၊ keyboard viewport ပြောင်းခြင်း၊ menu bounds၊ scroll/focus fallback၊ semantic table rows နှင့် generated CSS safeguards ကို စစ်သည်။ ယင်းတို့သည် pixel layout သို့မဟုတ် တကယ့် iOS WebKit test အစား မထိုးပါ။ Browser preview host မရသဖြင့် အထက်ပါ manual/device checks ကို ဆက်လုပ်ရန် လိုသည်။
