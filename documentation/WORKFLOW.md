# Workflow — လုပ်ဆောင်ပုံအဆင့်ဆင့်

**MY:** Batch တစ်ခုစီတွင် ဤ workflow ကို သုံးပါ။ မူရင်းစည်းမျဉ်းများကို [Project history](PROJECT_HISTORY.md#repository-engineering-rules) မှ ဖတ်ပြီး လက်ရှိအသုံးပြုသူ၏ လိုအပ်ချက်နှင့် ကိုက်ညီအောင် လုပ်ပါ။

**EN:** Use this workflow for each batch. Read the authoritative [engineering rules](PROJECT_HISTORY.md#repository-engineering-rules) and apply them within the user's current task.

## ၁။ လက်ရှိအခြေအနေ စစ်ခြင်း / Inspect current state

**MY:** Repository root တွင် branch၊ မပြီးသေးသော local changes နှင့် remote ကို စစ်ပါ။ အခြားသူ၏ မသိမ်းရသေးသော changes ကို overwrite/reset/stash မလုပ်ပါနှင့်။ History ထဲရှိ ယခင် branch state ကို လက်ရှိအခြေအနေဟု မယူဆပါနှင့်။

**EN:** From the repository root, inspect the branch, working tree and remote. Preserve others' uncommitted changes; do not reset, overwrite or stash them automatically. Historical branch state is not the current state.

```powershell
git status --short --branch
git remote -v
git fetch origin
git log -5 --oneline origin/main
```

## ၂။ လုပ်ငန်းအတိုင်းအတာနှင့် branch / Scope and branch

**MY:** [Roadmap](ROADMAP.md) မှ လုပ်ငန်းတစ်ခု သို့မဟုတ် user တောင်းဆိုချက်တစ်ခုအတွက် ပြီးစီးရန်စံနှုန်းကို သတ်မှတ်ပါ။ Working tree ရှင်းပြီး changes အသစ်စမည်ဆိုလျှင် updated `origin/main` မှ branch ခွဲပါ။ ဆက်လုပ်နေသော branch ဖြစ်လျှင် PR/base ကို အရင်စစ်ပါ။

**EN:** Define acceptance criteria for one roadmap item or user request. For new work with a clean working tree, branch from the updated `origin/main`. For ongoing work, first verify the existing PR and base.

```powershell
# Example branch name; use a name appropriate to the task.
git switch -c feat/next-task origin/main
```

## ၃။ Duplicate audit နှင့် implementation / Duplicate audit and implementation

- **MY:** `rg` ဖြင့် equivalent logic/components ရှာပြီး ရှိပြီးသား owner ကို ပြန်သုံးပါ — DRY။ **EN:** Search with `rg` and reuse existing owners for equivalent logic/components — DRY.
- **MY:** Permissions/API contracts/product configuration ကို သတ်မှတ်ထားသော source တစ်နေရာမှသာ ယူပါ — Single Source of Truth။ **EN:** Import permissions, API contracts and configuration from their authoritative modules — Single Source of Truth.
- **MY:** Header၊ sidebar၊ form၊ table၊ loading နှင့် modal UI ကို ပြန်သုံးပါ။ **EN:** Reuse header, sidebar, form, table, loading and modal UI.
- **MY:** UI၊ domain validation၊ API adapters၊ authorization နှင့် SQL migrations တို့ကို တာဝန်ခွဲထားပါ။ **EN:** Separate UI, domain validation, API adapters, authorization and SQL migrations.
- **MY:** Fixed palette၊ fonts၊ language ၆ မျိုး၊ left mobile navigation နှင့် browser policy ကို ထိန်းပါ။ **EN:** Preserve the fixed palette, fonts, six languages, left mobile navigation and browser policy.

**MY:** Owner mapping ကို [Codex handoff](CODEX_HANDOFF.md) မှ ကြည့်ပါ။ Policy ပြောင်းလျှင် `src/admin/policy.json` ကို အရင်ပြင်ပြီး generator ကို သုံးပါ။ Live migrations အဟောင်းကို rewrite/rerun လုပ်ခြင်းအစား incremental migration အသစ် ထည့်ပါ။

**EN:** Consult the [owner map](CODEX_HANDOFF.md). Change `src/admin/policy.json` before generating policy SQL. For a live database, add an incremental migration instead of rewriting/rerunning applied migrations.

## ၄။ စစ်ဆေးမှု / Verification

| ပြင်ဆင်မှု / Change                  | စစ်ဆေးရန် / Verification                                                                                                                   |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript/domain/auth/data flow | `npm.cmd test` နှင့် `npm.cmd run build` / Tests and production build                                                                       |
| CSS/mobile/palette               | Production build၊ affected pages/languages နှင့် target-device layout / Build plus affected pages/languages and target-device layout        |
| SQL/permissions                  | Database tests၊ policy drift check နှင့် hosted scope/denial checks / Database tests, policy drift and hosted scope/denial checks           |
| Documentation only               | Relative links/anchors၊ file paths၊ Markdown preview နှင့် `git diff --check` / Links/anchors, file paths, Markdown preview and diff review |

**MY:** [Root README](../README.md#run-locally) ရှိ Node version နှင့် install/run commands ကို သုံးပါ။ Windows PowerShell တွင် `npm.ps1` ပိတ်ထားလျှင် `npm.cmd` သုံးပါ။ Browser/device test မလုပ်နိုင်လျှင် အောင်မြင်ကြောင်း မရေးဘဲ ကျန်ရှိမှုအဖြစ် မှတ်ပါ။

**EN:** Use the Node requirements and install/run commands in the [root README](../README.md#run-locally). Use `npm.cmd` when PowerShell blocks `npm.ps1`. Record unavailable browser/device checks as pending, not passed.

## ၅။ မှတ်တမ်းနှင့် commit / Documentation and commit

**MY:** ပြီးခဲ့သည့်အလုပ်နှင့် actual checks ကို [implementation log](IMPLEMENTATION_LOG.md) တွင် မှတ်ပါ။ [Roadmap](ROADMAP.md) အခြေအနေကို အထောက်အထားရှိမှ ပြောင်းပါ။ Architecture/စည်းမျဉ်းဆုံးဖြတ်ချက်အသစ်ရှိလျှင် history ကို update လုပ်ပါ။ Secret၊ `.env.local`၊ real applicant data၊ generated build နှင့် dependencies ကို မတင်ပါနှင့်။

**EN:** Record completed work and actual checks in the [implementation log](IMPLEMENTATION_LOG.md). Update the [roadmap](ROADMAP.md) only when evidence supports the change. Add architecture/rule decisions to history. Exclude secrets, `.env.local`, real applicant data, generated builds and dependencies.

```powershell
git diff --check
git diff --stat
git status --short
# Stage only the reviewed task files, then use a concise commit message.
```

## ၆။ Push နှင့် Pull Request / Push and pull request

**MY:** Task branch ကို push လုပ်ပြီး GitHub မှ `base: main`၊ `compare: task branch` ဖြင့် PR ဖွင့်ပါ။ Title တိုတိုနှင့် resulting behaviour၊ relevant checks၊ database/environment dependencies နှင့် မစမ်းရသေးသောအပိုင်းကို ရေးပါ။ PR တစ်ခုရှိပြီးသားလျှင် ထပ်မဖွင့်ဘဲ ယင်း PR ကို update လုပ်ပါ။

**EN:** Push the task branch and open a GitHub PR with `base: main` and `compare: task branch`. Use a concise title and describe resulting behaviour, relevant checks, database/environment dependencies and verification limits. Update an existing PR for the branch instead of creating a duplicate.

**MY:** PR ဖွင့်ခြင်းသည် production release မဟုတ်ပါ။ Vercel preview/checks နှင့် diff ကို စစ်ပြီး release လုပ်ရန် သတ်မှတ်ထားသောအခါမှ merge လုပ်ပါ။ GitHub/Vercel access မရလျှင် ပြီးစီးပြီးသားအလုပ်နှင့် ပိတ်နေသော action ကို ခွဲ၍ မှတ်ပါ။

**EN:** Opening a PR is distinct from releasing production. Review the Vercel preview/checks and diff, then merge within the agreed release scope. If GitHub/Vercel access is unavailable, distinguish completed work from the blocked action.

## ၇။ Release နှင့် rollback / Release and rollback

**MY:** Vercel project ၏ Production branch ကို စစ်ပါ။ `main` ဖြစ်လျှင် merge မှ Production deployment စတင်နိုင်သည်။ Deployment `Ready`၊ deployed commit၊ direct-route refresh၊ public/admin flows နှင့် environment values မှန်ကြောင်း စစ်ပြီး release record တွင် မှတ်ပါ။ Frontend rollback နှင့် database migration/data rollback ကို သီးခြားစီ စီမံပါ။

**EN:** Verify the project's Production branch. If it is `main`, merging can trigger a Production deployment. Record the deployed commit and check Ready status, direct-route refresh, public/admin flows and environment configuration. Treat frontend rollback separately from database migration/data recovery.

**MY:** Domain cutover အတွက် [မူရင်းအစီအစဉ်](PROJECT_HISTORY.md)၊ Supabase activation အတွက် [setup runbook](../supabase/README.md) ကို ဆက်သုံးပါ။ / **EN:** Use the [original-domain plan](PROJECT_HISTORY.md) for domain cutover and the [setup runbook](../supabase/README.md) for Supabase activation.

Official references: [GitHub PRs](https://docs.github.com/en/pull-requests/get-started/pull-request-quickstart), [Vercel Git deployments](https://vercel.com/docs/git).
