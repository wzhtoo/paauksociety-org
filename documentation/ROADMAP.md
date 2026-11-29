# Roadmap — နောက်လုပ်မည့်အဆင့်များ

**MY:** အောက်ပါအချက်များသည် စီစဉ်ထားသော လုပ်ငန်းများဖြစ်ပြီး ပြီးစီးကြောင်း ကြေညာချက် မဟုတ်ပါ။ Task တစ်ခုစီစချိန်တွင် code၊ Git နှင့် service အခြေအနေကို ပြန်စစ်ပါ။ အောက်ပါအစဉ်သည် အကြံပြု dependency order ဖြစ်ပြီး အသုံးပြုသူ၏ နောက်ဆုံးလိုအပ်ချက်အတိုင်း ပြင်နိုင်သည်။

**EN:** These are planned tasks, not completed capabilities. Recheck code, Git and service state before starting each task. The sequence is a suggested dependency order and can change with the user's latest requirements.

## P1 — Live Supabase အသက်သွင်းခြင်း / Activate live Supabase

**အခြေအနေ / Status:** တစ်စိတ်တစ်ပိုင်း စစ်ဆေးပြီး / Partially verified (29 November 2026). **Dependency:** Project owner access နှင့် browser-safe configuration / Project owner access and browser-safe configuration.

**MY:** User က migrations နှစ်ခု၊ authentication user နှင့် first-admin bootstrap ကို Supabase dashboard မှ အောင်မြင်စွာ လုပ်ပြီး Vercel Production variables ထည့်ကာ redeploy လုပ်ထားသည်။ Publishable key value ရှေ့တွင် variable name ပါနေမှုကို ပြင်ပြီးနောက် user က Admin ဝင်နိုင်ကြောင်း အတည်ပြုထားသည်။ Hosted data persistence၊ role/scope/capacity/concurrency နှင့် recovery email စစ်ဆေးမှုများ ကျန်နေသဖြင့် P1 ကို complete မသတ်မှတ်ရသေးပါ။

**EN:** The owner successfully applied both migrations, created an authentication user and bootstrapped the first administrator through the Supabase dashboard, then configured and redeployed Vercel Production. After removing an environment-variable name accidentally included in the publishable-key value, the owner confirmed Admin sign-in. Hosted persistence, role/scope/capacity/concurrency and recovery-email checks remain pending, so P1 is not complete.

**MY:** [Supabase setup guide](../supabase/README.md) ကို အဓိက runbook အဖြစ် သုံးပါ။ Project ဖန်တီးခြင်း၊ migrations ကို အစဉ်အတိုင်း apply လုပ်ခြင်း၊ ပထမ authentication account နှင့် admin profile သတ်မှတ်ခြင်း၊ Auth redirect/email settings နှင့် local/Vercel environment variables တို့ကို ချိတ်ဆက်ပါ။ ရှိပြီးသား project/database ရှိလာလျှင် migrations apply ပြီး/မပြီး အရင်စစ်ပါ။

**EN:** Use the [Supabase setup guide](../supabase/README.md) as the authoritative runbook: create the project, apply migrations in order, provision the first authentication account and admin profile, configure Auth redirects/email, and connect local/Vercel environment variables. If a project already exists, first inspect its applied migrations.

**ပြီးစီးရန် / Done when:**

- **MY:** `/admin` တွင် staff login လုပ်နိုင်ပြီး centre နှင့် synthetic application တင်ထားသော data သည် reload ပြီးလည်း ကျန်သည်။ **EN:** Staff can sign in at `/admin`, and centres plus synthetic application records persist after reload.
- **MY:** Anonymous/non-staff မဖတ်နိုင်ခြင်း၊ assigned centre scope၊ suspended staff၊ illegal transitions နှင့် capacity/concurrency ကို hosted environment တွင် စမ်းပြီးဖြစ်သည်။ **EN:** Hosted checks cover anonymous/non-staff denial, centre scope, suspended staff, invalid transitions and capacity/concurrency.
- **MY:** Password recovery email/link ကို တကယ့် test inbox ဖြင့် စမ်းထားပြီး secrets များ repo/browser bundle ထဲ မပါပါ။ **EN:** Password recovery works with a test inbox, and secrets are absent from the repository/browser bundle.

## P2 — Public application ကို backend ချိတ်ခြင်း / Connect public application intake

**အခြေအနေ / Status:** စီစဉ်ထားသည် / Planned. **Dependency:** P1 နှင့် official application လုပ်ငန်းစဉ်ပိုင်ရှင်၏ သတ်မှတ်ချက် / P1 and the official application's operational requirements.

**MY:** လက်ရှိ worksheet မှတစ်ဆင့် အသစ်တင်မည်လား၊ မူရင်း portal နှင့် ပေါင်းစည်းမည်လားကို သတ်မှတ်ပါ။ Public submission အတွက် shared request/response contract၊ server validation၊ abuse prevention၊ duplicate/retry handling၊ photo access/storage၊ retention နှင့် receipt/status notification တို့ကို စီမံပါ။ Admin repository interface ကို ပြန်သုံးနိုင်သည့်အပိုင်းမှသာ ပြန်သုံးပြီး anonymous client အတွက် staff table permissions ကို မဖွင့်ပါနှင့်။

**EN:** Decide whether the worksheet will submit new records or integrate with the existing official portal. Define the shared public request/response contract, server validation, abuse prevention, duplicate/retry handling, photo storage/access, retention and receipt/status notifications. Reuse appropriate admin contracts without granting anonymous clients staff-table privileges.

**ပြီးစီးရန် / Done when:**

- **MY:** Synthetic form submission တစ်ခုသာ database တွင် တင်ပြီး authorized admin က ကြည့်နိုင်သည်။ Retry လုပ်လျှင် duplicate မဖြစ်ဘဲ server အမှားနှင့် success ကို UI က မှန်ကန်စွာ ပြသည်။ **EN:** A synthetic submission is stored once and visible to authorized staff; retries avoid duplicates, and the UI reports server failure/success accurately.
- **MY:** Photo permissions နှင့် validation ကို စမ်းထားပြီး ထိုအချိန်မှသာ UI ကို “တင်ပြီး” ဟု ပြောင်းပြသည်။ **EN:** Photo permissions and validation are verified before the UI claims a real submission.

## P3 — Device နှင့် language QA / Device and language QA

**အခြေအနေ / Status:** စီစဉ်ထားသည် / Planned. **Dependency:** စမ်းနိုင်သော deployment နှင့် devices / A testable deployment and devices. P1 နှင့် တစ်ပြိုင်နက် လုပ်နိုင်သည် / Can run alongside P1.

**MY:** [Mobile test matrix](../supabase/README.md) အတိုင်း 320px၊ iPhone 7 375 × 667 နှင့် 414px၊ landscape၊ keyboard ပေါ်/ပိတ်၊ zoom၊ language ၆ မျိုး၊ focus၊ menu၊ form နှင့် print ကို စမ်းပါ။ Browser targets ကို `package.json` မှသာ ယူပြီး မစမ်းရသေးသည့် iOS version ကို support ပြီးဟု မကြေညာပါနှင့်။

**EN:** Follow the [mobile test matrix](../supabase/README.md) for 320px, iPhone 7 at 375 × 667, 414px, landscape, keyboard opening/closing, zoom, six languages, focus, menus, forms and printing. Use `package.json` as the browser-policy source and do not claim untested iOS support.

**ပြီးစီးရန် / Done when:** Device/OS/browser version၊ deployment commit၊ screenshots နှင့် pass/fail ကို log တွင် မှတ်ပြီး blocking layout/accessibility issues ကို ပြင်ထားသည်။ / Record device/OS/browser versions, deployment commit, screenshots and pass/fail results, then resolve blocking layout/accessibility issues.

## P4 — Live operations နှင့် recovery / Live operations and recovery

**အခြေအနေ / Status:** စီစဉ်ထားသည် / Planned. **Dependency:** P1; public intake စမ်းရာတွင် P2 ပါဝင်မည် / P1; include P2 when verifying public intake.

**MY:** တာဝန်ရှိ staff account/roles၊ centre data၊ production environment၊ email delivery၊ error monitoring နှင့် database backup/restore လုပ်ငန်းစဉ်ကို စမ်းပါ။ Demo data ကို production records အဖြစ် မကူးပါနှင့်။ Backup ပြန်ယူခြင်းကြောင့် အသစ်ဝင်လာသော real records မပျောက်စေရန် recovery လုပ်ငန်းစဉ် သတ်မှတ်ပါ။

**EN:** Verify staff accounts/roles, centre data, production configuration, email delivery, error monitoring and database backup/restore procedures. Do not promote demo records into production. Define recovery steps that preserve newly received real records.

**ပြီးစီးရန် / Done when:** Synthetic end-to-end checks၊ staff access review နှင့် restore rehearsal အောင်မြင်ပြီး operations owner နှင့် release/rollback record ရှိသည်။ / Synthetic end-to-end checks, staff access review and a restore rehearsal pass, with an operations owner and release/rollback record.

## P5 — မူရင်း domain နှင့် ချိတ်ခြင်း / Connect the official domain

**အခြေအနေ / Status:** ပြင်ပ access/ပိုင်ရှင်အတည်ပြုချက် လိုသည် / External access and ownership confirmation required.

**MY:** [Project history ရှိ domain integration plan](PROJECT_HISTORY.md) အတိုင်း original repo/hosting access၊ content/branding၊ DNS/mail/app dependencies၊ backups၊ legacy URLs/SEO နှင့် rollback ကို စစ်ပါ။ လိုအပ်လျှင် သဘောတူထားသော staging subdomain ဖြင့် အရင်စမ်းပါ။

**EN:** Follow the [domain integration plan](PROJECT_HISTORY.md): verify original repository/hosting access, content/branding, DNS/mail/app dependencies, backups, legacy URLs/SEO and rollback. Test through an agreed staging subdomain when appropriate.

**ပြီးစီးရန် / Done when:** တာဝန်ခံက launch ကို လက်ခံပြီး HTTPS/redirects၊ email၊ official portal၊ legacy links နှင့် rollback စမ်းသပ်မှု အောင်မြင်သည်။ / The owner accepts launch, and HTTPS/redirects, email, the official portal, legacy links and rollback checks pass.

## P6 — အသုံးပြုမှုပမာဏအလိုက် တိုးချဲ့ခြင်း / Scale from measured usage

**MY:** Records များလာမှ server-side filtering/pagination/aggregates၊ background notifications နှင့် monitoring လိုအပ်ချက်ကို တိုင်းတာ၍ လုပ်ပါ။ လက်ရှိ client-side list workflow ကို မရှိသေးသော real volume အပေါ် အခြေခံ၍ မလိုအပ်ဘဲ ပြန်မရေးပါနှင့်။ Schema/policy ပြောင်းလျှင် live database အတွက် incremental migration ထည့်ပါ။

**EN:** Use measured record volume to decide on server-side filtering/pagination/aggregates, background notifications and monitoring. Avoid speculative rewrites of the current client-side lists. Add incremental migrations for schema/policy changes to an existing live database.

**ပြီးစီးရန် / Done when:** တိကျသော performance/operation လိုအပ်ချက်နှင့် စမ်းသပ်ချက် ရှိပြီး existing role scope၊ API contract နှင့် data integrity ကို ဆက်ထိန်းထားသည်။ / A measured performance/operational requirement is met without breaking role scope, API contracts or data integrity.
