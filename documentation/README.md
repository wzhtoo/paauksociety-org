# Documentation — စာတမ်းများ

**MY:** ဖားအောက်အသင်း website နှင့် Admin workspace ကို ဆက်လက်ထိန်းသိမ်းရန် အစပြုဖတ်ရမည့်နေရာဖြစ်သည်။ ပြီးခဲ့သည့် ဆုံးဖြတ်ချက်များ၊ လက်ရှိ code အခြေအနေ၊ နောက်လုပ်ငန်းများနှင့် Codex handoff ကို ခွဲ၍ မှတ်တမ်းတင်ထားသည်။

**EN:** Start here when maintaining the Pa-Auk Society website and admin workspace. These documents distinguish past decisions, the current code, planned work, and the context needed to resume with Codex.

## ဖတ်ရမည့်အစဉ် / Reading order

| စာတမ်း / Document                               | ရည်ရွယ်ချက် / Purpose                                                                                                     |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [IMPLEMENTATION_LOG.md](IMPLEMENTATION_LOG.md) | လုပ်ဆောင်ပြီးသား အဆင့်များနှင့် စစ်ဆေးမှုအထောက်အထား / Completed work and verification evidence                                     |
| [ROADMAP.md](ROADMAP.md)                       | မပြီးသေးသည့် လုပ်ငန်း၊ dependency နှင့် လက်ခံစစ်ဆေးချက် / Pending work, dependencies and acceptance criteria                       |
| [WORKFLOW.md](WORKFLOW.md)                     | Branch မှ implementation၊ စစ်ဆေးမှု၊ PR နှင့် release အထိ / Branch, implementation, verification, PR and release workflow     |
| [CODEX_HANDOFF.md](CODEX_HANDOFF.md)           | Code owners၊ ဆက်လုပ်ပုံနှင့် ကူးသုံးနိုင်သော prompt / Code ownership, resumption procedure and copyable prompts                     |
| [PROJECT_HISTORY.md](PROJECT_HISTORY.md)       | မူရင်းမှတ်တမ်း၊ repository စည်းမျဉ်းနှင့် domain ချိတ်ဆက်ရေးအစီအစဉ် / Original history, repository rules and domain integration plan |
| [Supabase setup](../supabase/README.md)        | Database နှင့် staff account အသက်သွင်းရန် အသေးစိတ် / Detailed database and staff activation instructions                       |
| [Root README](../README.md)                    | Project run commands၊ features နှင့် browser policy / Run commands, features and browser policy                          |

## လက်ရှိအခြေအနေ / Current state

**MY:** ၂၀၂၆ နိုဝင်ဘာ ၂၈၊ Asia/Rangoon တွင် `origin/main` ကို fetch လုပ်၍ စစ်ထားသည်။ Admin branch ကို [PR #1](https://github.com/wzhtoo/paauksociety-org/pull/1) မှတစ်ဆင့် `7569931` ဖြင့် merge လုပ်ထားသည်။ ဤစာတမ်း batch သည် `docs/bilingual-workflow` branch မှ စတင်သည်။ Branch နှင့် deployment အခြေအနေ ပြောင်းနိုင်သောကြောင့် နောက် session တွင် ပြန်စစ်ရမည်။

**EN:** Verified after fetching `origin/main` on 28 November 2026, Asia/Rangoon: the admin branch was merged through [PR #1](https://github.com/wzhtoo/paauksociety-org/pull/1) at `7569931`. This documentation batch starts on `docs/bilingual-workflow`. Recheck branch and deployment state in every new session.

- **MY:** Public website၊ application worksheet နှင့် Admin demo ကို code တွင် တည်ဆောက်ထားသည်။ Demo သည် page memory ထဲတွင်သာ ရှိသည်။ **EN:** The code includes the public website, application worksheet and memory-only admin demo.
- **MY:** Supabase adapter နှင့် migrations ရှိပြီးဖြစ်သော်လည်း hosted database၊ account/email flow နှင့် production configuration ကို အတည်ပြုစမ်းသပ်ခြင်း ကျန်သည်။ **EN:** Supabase adapters and migrations exist; hosted database, account/email flows and production configuration still need verification.
- **MY:** Public form သည် တကယ့်လျှောက်လွှာ ပို့မပေးသေးပါ။ Official application portal ကို ဆက်ညွှန်းထားသည်။ **EN:** The public form does not submit real applications; it continues to link to the official portal.
- **MY:** Main/Admin တွင် တူညီသော fixed monastery palette၊ မူလ fonts၊ ဘာသာစကား ၆ မျိုးနှင့် ဘယ်ဘက် mobile menu ကို ထိန်းထားရမည်။ **EN:** Preserve the shared fixed monastery palette, existing fonts, six languages and left mobile navigation.

## မှတ်တမ်းပိုင်ရှင် / Documentation ownership

**MY:** Engineering rules ၏ မူရင်းသည် [PROJECT_HISTORY.md](PROJECT_HISTORY.md#repository-engineering-rules) ဖြစ်သည်။ Runtime contract/configuration များ၏ မူရင်းသည် code ဖြစ်သည်။ လုပ်ဆောင်ပြီးသားအချက်ကို log တွင်၊ မလုပ်ရသေးသည့်အချက်ကို roadmap တွင် ရေးပါ။ `PROJECT_HISTORY.md` ကို repository root တွင် ထပ်မကူးပါနှင့်။ မူလ history အကြောင်းအရာကို ထိန်းထားပြီး အသစ်ရေးသော workflow၊ log၊ roadmap နှင့် handoff ကို နှစ်ဘာသာဖြင့် ဆက်ထိန်းပါ။

**EN:** [PROJECT_HISTORY.md](PROJECT_HISTORY.md#repository-engineering-rules) owns the engineering rules; code owns runtime contracts and configuration. Record completed work in the log and pending work in the roadmap. Do not duplicate `PROJECT_HISTORY.md` at the repository root. Preserve the original historical record and maintain new workflow, log, roadmap and handoff content bilingually.

**MY:** Codex နဲ့ ပြန်စလျှင် [handoff prompt](CODEX_HANDOFF.md#resumption-prompt) ကို သုံးပါ။ Folder ရှိရုံဖြင့် Codex က စာတမ်းအားလုံးကို အလိုအလျောက် ဖတ်ပြီးသားဟု မယူဆပါနှင့်။

**EN:** Use the [handoff prompt](CODEX_HANDOFF.md#resumption-prompt) when resuming with Codex. The presence of this folder alone does not mean every document has been loaded automatically.
