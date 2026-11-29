# Codex handoff — နောက်တစ်ကြိမ် ဆက်လက်တည်ဆောက်ရန်

## ပြန်စနိုင်ပါသလား / Can Codex resume this project?

**MY:** ရပါသည်။ Repository ကို ဖွင့်ပြီး မိမိလုပ်စေလိုသည့် task၊ ဖတ်ရမည့်စာတမ်းများနှင့် ပြီးစီးရန်စံနှုန်းကို အတိအကျ ပေးပါ။ Codex က လက်ရှိ files/Git state ကို စစ်ပြီး ရှိပြီးသား implementation ကို ဆက်တိုးနိုင်သည်။ စာတမ်းသည် context ပေးရန်ဖြစ်ပြီး ရှိပြီးသား code ကို အလိုအလျောက် ပြန်ရေးရန် မဟုတ်ပါ။

**EN:** Yes. Open the repository and specify the task, documents to read and acceptance criteria. Codex can inspect the current files/Git state and extend the existing implementation. These documents provide context; they are not a request to rebuild existing code.

**MY:** Codex သည် `AGENTS.md` နှင့် configure လုပ်ထားသော guidance files များကို discovery လုပ်နိုင်သော်လည်း `documentation/` ထဲရှိ Markdown ဖိုင်တိုင်းကို အလိုအလျောက်ဖတ်မည်ဟု မယူဆရ။ ယခင် user ရွေးချယ်ထားသော `PROJECT_HISTORY.md` အမည်ကို ဆက်ထိန်းထားပြီး `AGENTS.md` အသစ် မဖန်တီးထားပါ။ ထို့ကြောင့် အောက်ပါ prompt မှ ဖတ်ရမည့် files ကို တိုက်ရိုက်ညွှန်းပါ။ [Official instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

**EN:** Codex discovers `AGENTS.md` and configured guidance files; do not assume it automatically loads every Markdown file under `documentation/`. This repository preserves the user's earlier choice of `PROJECT_HISTORY.md` and does not reintroduce `AGENTS.md`. Explicitly name the documents in the prompt below. [Official instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## စတင်စစ်ဆေးရန် / Initial inspection

**MY:** `README.md`၊ [documentation index](README.md)၊ [workflow](WORKFLOW.md)၊ [engineering rules](PROJECT_HISTORY.md#repository-engineering-rules) နှင့် task သက်ဆိုင်သော [roadmap](ROADMAP.md) အပိုင်းကို ဖတ်ပါ။ `git status`၊ current branch၊ remote နှင့် latest `origin/main` ကို စစ်ပါ။ Chat အဟောင်း၏ branch၊ test count သို့မဟုတ် deployment state ကို လက်ရှိအဖြစ် မယူဆပါနှင့်။

**EN:** Read the root `README.md`, [documentation index](README.md), [workflow](WORKFLOW.md), [engineering rules](PROJECT_HISTORY.md#repository-engineering-rules) and relevant [roadmap](ROADMAP.md) item. Inspect `git status`, the current branch, remote and latest `origin/main`. Do not treat an old chat's branch, test count or deployment state as current.

**MY:** လက်ရှိဆုံးဖြတ်ချက်များမှာ Supabase ကို ဆက်သုံးခြင်း၊ fixed monastery palette၊ မူလ fonts၊ language ၆ မျိုး၊ ဘယ်ဘက် mobile menu နှင့် `package.json` browser policy ကို ထိန်းခြင်းတို့ဖြစ်သည်။ User က အတိအလင်း ပြောင်းရန် မတောင်းလျှင် ယင်းအချက်များကို ဆက်ထိန်းပါ။

**EN:** Current decisions are Supabase, one fixed monastery palette, existing fonts, six languages, left mobile navigation and the browser policy in `package.json`. Preserve them unless the user requests a change.

## Code ပိုင်ရှင်များ / Code ownership map

**MY:** အောက်ပါ owner များကို အရင်ဖတ်ပြီးမှ equivalent logic အသစ် ထပ်ထည့်ပါ။ အသေးစိတ်စည်းမျဉ်း၏ မူရင်းကို history တွင် ထိန်းထားသည်။ / **EN:** Read these owners before adding equivalent logic. The history remains the authority for detailed engineering rules.

| တာဝန် / Concern                                        | Owner                                                                                                                                                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| App routing / စာမျက်နှာလမ်းကြောင်း                        | [src/App.tsx](../src/App.tsx), [public sections](../src/pages/SinglePage.tsx), [section navigation](../src/pages/useSectionNavigation.ts), [AdminApp.tsx](../src/admin/AdminApp.tsx), [WorkspaceRoutes.tsx](../src/admin/WorkspaceRoutes.tsx); development-only demo: [DemoWorkspace.tsx](../src/admin/DemoWorkspace.tsx) |
| Shared content/navigation/contact / မူရင်း content      | [src/content.ts](../src/content.ts), [src/components.tsx](../src/components.tsx)                                                                                                           |
| Language and public translations / ဘာသာစကား           | [src/i18n.tsx](../src/i18n.tsx), [src/locales/catalogue.ts](../src/locales/catalogue.ts)                                                                                                   |
| Palette and header controls / အရောင်နှင့် header          | [src/palette.css](../src/palette.css), [src/preferences.css](../src/preferences.css), [src/Preferences.tsx](../src/Preferences.tsx)                                                        |
| Public form fields/validation/copy / လျှောက်လွှာ          | [src/application/schema.ts](../src/application/schema.ts), [shared validation](../src/lib/validation.ts), [src/application/copy.ts](../src/application/copy.ts), [src/application/messages.ts](../src/application/messages.ts) |
| Admin contract/types/validation / Admin contract      | [src/admin/domain.ts](../src/admin/domain.ts)                                                                                                                                              |
| Permissions/status policy and SQL generator / ခွင့်ပြုချက် | [src/admin/policy.json](../src/admin/policy.json), [scripts/admin-policy.mjs](../scripts/admin-policy.mjs)                                                                                 |
| Admin data access/state/copy / Admin data             | [src/admin/supabase.ts](../src/admin/supabase.ts), [src/admin/demo.ts](../src/admin/demo.ts), [src/admin/context.tsx](../src/admin/context.tsx), [src/admin/copy.ts](../src/admin/copy.ts) |
| Shared table/modal/loading/menu / ပြန်သုံးနိုင်သော UI       | [src/ui](../src/ui), [pagination bounds](../src/ui/pagination.ts)                                                                                                                            |
| Viewport/focus/scroll fallback / Browser helpers      | [src/lib/browser.ts](../src/lib/browser.ts), [src/ui/useViewportMetrics.ts](../src/ui/useViewportMetrics.ts)                                                                               |
| Database schema and bootstrap / Database              | [supabase/migrations](../supabase/migrations), [supabase/bootstrap.sql](../supabase/bootstrap.sql)                                                                                         |
| Tests/build/browser targets / စစ်ဆေးမှု                  | [package.json](../package.json), [src/test](../src/test), [scripts/admin-database.test.mjs](../scripts/admin-database.test.mjs), [scripts/check-compat.mjs](../scripts/check-compat.mjs)   |

## Implementation ဆက်လုပ်ပုံ / Implementation procedure

1. **MY:** Current code နှင့် task ကို တိုက်စစ်၍ လိုနေသည့်အပိုင်းကိုသာ ရွေးပါ။ **EN:** Reconcile the task with current code and identify the missing behaviour.
2. **MY:** `rg` ဖြင့် shared owner/callers ကို ရှာပြီး UI/domain/API/SQL တာဝန်ခွဲပါ။ **EN:** Find owners/callers with `rg` and separate UI, domain, API and SQL changes.
3. **MY:** လုပ်ဆောင်ချက်နှင့် failure cases အတွက် acceptance criteria သတ်မှတ်ပြီး focused branch မှ ပြင်ပါ။ **EN:** Define success/failure acceptance criteria and implement on a focused branch.
4. **MY:** Database task ဖြစ်လျှင် ပထမဦးစွာ project/migration state နှင့် permissions ကို စစ်ပါ။ မူရင်း public worksheet ကို live submission ဟု မကြေညာပါနှင့်။ **EN:** For database work, inspect project/migration state and permissions first. Do not label the worksheet as live intake before integration is verified.
5. **MY:** [Workflow](WORKFLOW.md) အတိုင်း သင့်လျော်သော tests/build နှင့် လက်တွေ့စစ်ဆေးမှုကို လုပ်ပါ။ မရသည့် check ကို မှန်ကန်စွာ မှတ်ပါ။ **EN:** Run the appropriate tests/build and manual checks from the [workflow](WORKFLOW.md), recording unavailable checks accurately.
6. **MY:** Log/roadmap/history ကို update လုပ်ပြီး diff review၊ commit၊ push နှင့် တောင်းဆိုထားပါက PR ဖွင့်ပါ။ **EN:** Update the log/roadmap/history, review the diff, commit, push and open a PR when requested.

<a id="resumption-prompt"></a>

## ပြန်စရန် Prompt / Resumption prompt

**MY:** အောက်ပါ prompt ကို ကူးပြီး `ယခုလုပ်ငန်း` နေရာကို ပြင်ပါ။ Repository ကို Codex တွင် ဖွင့်ထားရမည်။ / **EN:** Copy the prompt and replace the task. Open the repository in Codex first.

```text
ဤ repository ကို ဆက်လက်တည်ဆောက်ပေးပါ။
README.md၊ documentation/README.md၊ documentation/CODEX_HANDOFF.md၊
documentation/WORKFLOW.md၊ documentation/PROJECT_HISTORY.md ၏ engineering rules
နှင့် documentation/ROADMAP.md ထဲက သက်ဆိုင်ရာအပိုင်းကို အရင်ဖတ်ပါ။

ယခုလုပ်ငန်း: [လုပ်စေလိုသည့်အချက်နှင့် ပြီးစီးရန်စံနှုန်း ရေးပါ]

လက်ရှိ Git/code state ကို အရင်စစ်ပြီး uncommitted changes မပျောက်စေပါနှင့်။
DRY၊ Single Source of Truth၊ reusable UI၊ separation of concerns နှင့်
duplicate audit ကို လိုက်နာပါ။ လက်ရှိ palette/fonts/languages/browser policy ကို ထိန်းပါ။
အဟောင်းကို ပြန်မဆောက်ဘဲ ရှိပြီးသား owner များမှ ဆက်တိုးပါ။
သင့်လျော်သော checks ကို run ပြီး bilingual log/roadmap ကို update လုပ်ပါ။
ပြီးလျှင် task branch ကို push လုပ်၍ main သို့ PR ဖွင့်ပေးပါ။
ဤ task တွင် production merge သို့မဟုတ် database/domain cutover မပါပါ။
```

```text
Continue this repository. First read README.md, documentation/README.md,
documentation/CODEX_HANDOFF.md, documentation/WORKFLOW.md, the engineering
rules in documentation/PROJECT_HISTORY.md, and the relevant ROADMAP.md item.

Task: [Describe the required behaviour and acceptance criteria.]

Inspect current Git/code state and preserve uncommitted changes.
Follow DRY, Single Source of Truth, reusable UI, separation of concerns
and a duplicate code audit. Preserve the palette, fonts, languages and browser policy.
Extend existing owners instead of rebuilding implemented features.
Run relevant checks and update the bilingual log/roadmap.
Push the task branch and open a PR against main when complete.
This task does not include production merging or database/domain cutover.
```

**MY:** P1 ကို စလိုပါက task နေရာတွင် “ရှိပြီးသား Supabase project state ကို အရင်စစ်ပြီး ROADMAP P1 အတိုင်း live Admin activation ကို ချိတ်ဆက်စမ်းသပ်ပါ။ Secrets များကို chat/repo/browser bundle တွင် မဖော်ပြပါနှင့်” ဟု ရေးနိုင်သည်။ Project access/configuration မရှိသေးလျှင် တကယ့် service activation အတွက် အဲဒီအချက်များ လိုမည်။

**EN:** For P1, use: “Inspect the existing Supabase project state, then connect and verify live Admin activation following ROADMAP P1. Do not expose secrets in chat, the repository or browser bundles.” Actual activation requires the appropriate project access/configuration.
