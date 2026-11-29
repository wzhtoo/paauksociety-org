import type { Localized } from './i18n'

export const contact = {
  email: 'paauktawya.pol@gmail.com',
  phones: [
    { display: '+95 99 6236 5225', href: 'tel:+959962365225' },
    { display: '+95 93 012 6452', href: 'tel:+95930126452' },
  ],
  application: 'https://apply.paauksociety.org/',
  map: 'https://www.google.com/maps/search/?api=1&query=Pa-Auk+Tawya+Meditation+Centre+Pyin+Oo+Lwin+Myanmar',
  address: {
    en: 'Pa-Auk Tawya Meditation Centre (Pyin Oo Lwin), Tat-Oo Dhamma Yeikthar (Extended), 3¼ miles, near KyinGaNaing Village, Kyauk-phyar-doe Village, Pyin Oo Lwin Township 05081, Mandalay Region, Myanmar.',
    my: 'ဖားအောက်တောရ တရားရိပ်သာ (ပြင်ဦးလွင်)၊ တပ်ဦးဓမ္မရိပ်သာ (တိုးချဲ့)၊ ၃ မိုင် ၂ ဖာလုံ၊ ကျင်ဂနိုင်ကျေးရွာအနီး၊ ကျောက်ဖျာဒိုးကျေးရွာ၊ ပြင်ဦးလွင်မြို့နယ် ၀၅၀၈၁၊ မန္တလေးတိုင်းဒေသကြီး၊ မြန်မာနိုင်ငံ။',
  },
}

// Section order, old URLs, navigation labels and document titles share one owner.
export const publicSections = [
  {
    id: 'home',
    path: '/',
    aliases: [],
    inNavigation: true,
    label: { en: 'Home', my: 'ပင်မစာမျက်နှာ' },
    title: { en: 'A place for the practice of Dhamma', my: 'တရားဓမ္မ ကျင့်ကြံရာ' },
  },
  {
    id: 'about',
    path: '/about',
    aliases: [],
    inNavigation: true,
    label: { en: 'Our society', my: 'အသင်းအကြောင်း' },
    title: { en: 'Our society', my: 'အသင်းအကြောင်း' },
  },
  {
    id: 'pariyatti',
    path: '/pariyatti',
    aliases: ['/paliyati'],
    inNavigation: true,
    label: { en: 'Pariyatti', my: 'ပရိယတ္တိ' },
    title: { en: 'Pariyatti education', my: 'ပရိယတ္တိပညာရေး' },
  },
  {
    id: 'faq',
    path: '/faq',
    aliases: [],
    inNavigation: true,
    label: { en: 'Visitor guide', my: 'ဧည့်သည်လမ်းညွှန်' },
    title: { en: 'Visitor guide', my: 'ဧည့်သည်လမ်းညွှန်' },
  },
  {
    id: 'links',
    path: '/links',
    aliases: [],
    inNavigation: false,
    label: { en: 'Dhamma connections', my: 'ဓမ္မဆိုင်ရာ လင့်ခ်များ' },
    title: { en: 'Dhamma connections', my: 'ဓမ္မဆိုင်ရာ လင့်ခ်များ' },
  },
  {
    id: 'contact',
    path: '/contact',
    aliases: ['/contact-us'],
    inNavigation: true,
    label: { en: 'Contact', my: 'ဆက်သွယ်ရန်' },
    title: { en: 'Contact us', my: 'ဆက်သွယ်ရန်' },
  },
] as const

export type PublicSectionId = (typeof publicSections)[number]['id']
export const sectionHref = (id: PublicSectionId) => `/#${id}`
export const navigation = publicSections
  .filter((section) => section.inNavigation)
  .map((section) => ({ to: sectionHref(section.id), section: section.id, label: section.label }))

export function publicSectionForLocation(pathname: string, hash: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/')
    return publicSections.find((section) => section.id === hash.slice(1)) ?? publicSections[0]
  return publicSections.find(
    (section) => section.path === path || (section.aliases as readonly string[]).includes(path),
  )
}

export type FaqCategory = 'practice' | 'planning' | 'daily-life'
export const faqCategories: { id: 'all' | FaqCategory; label: Localized }[] = [
  { id: 'all', label: { en: 'All questions', my: 'မေးခွန်းအားလုံး' } },
  { id: 'practice', label: { en: 'Meditation', my: 'တရားအားထုတ်ခြင်း' } },
  { id: 'planning', label: { en: 'Planning your stay', my: 'နေထိုင်ရန် ပြင်ဆင်ခြင်း' } },
  { id: 'daily-life', label: { en: 'Daily life', my: 'နေ့စဉ်နေထိုင်မှု' } },
]

export const faqs: { id: string; category: FaqCategory; question: Localized; answer: Localized }[] =
  [
    {
      id: 'instruction',
      category: 'practice',
      question: {
        en: 'Is meditation taught individually or in a group?',
        my: 'တစ်ဦးချင်း သင်ကြားပေးပါသလား၊ အဖွဲ့လိုက် သင်ကြားပါသလား။',
      },
      answer: {
        en: 'Teachers guide each meditator individually according to their progress. Group meditation sittings are expected, unless permission has been given to practise separately.',
        my: 'တရားအားထုတ်မှု တိုးတက်ပုံအလိုက် တစ်ဦးချင်း လမ်းညွှန်သင်ကြားပေးပါသည်။ သီးခြားအားထုတ်ခွင့် ရရှိထားခြင်းမရှိလျှင် အဖွဲ့လိုက် တရားထိုင်ချိန်များတွင် ပါဝင်ရပါမည်။',
      },
    },
    {
      id: 'duration',
      category: 'planning',
      question: { en: 'How long can I stay at the centre?', my: 'ရိပ်သာတွင် ဘယ်လောက်ကြာကြာ နေထိုင်နိုင်ပါသလဲ။' },
      answer: {
        en: 'The centre welcomes practice throughout the year rather than following a fixed retreat length. Include your intended arrival and departure dates in your application; your stay depends on approval and accommodation availability.',
        my: 'ရိပ်သာသည် တစ်နှစ်ပတ်လုံး တရားအားထုတ်နိုင်ပြီး သတ်မှတ်ထားသော တရားစခန်းကာလ မရှိပါ။ လျှောက်လွှာတွင် ရောက်ရှိမည့်နေ့နှင့် ပြန်မည့်နေ့ကို ဖော်ပြပါ။ နေထိုင်ခွင့်သည် ခွင့်ပြုချက်နှင့် နေရာရရှိမှုအပေါ် မူတည်ပါသည်။',
      },
    },
    {
      id: 'costs',
      category: 'daily-life',
      question: {
        en: 'Are there charges for food and accommodation?',
        my: 'စားသောက်နေထိုင်မှုအတွက် အခကြေးငွေ ပေးရပါသလား။',
      },
      answer: {
        en: 'The society’s published guidance describes food and accommodation as supported by donors, without a charge to meditators. Personal items, travel, and other expenses remain your responsibility. Confirm current arrangements with the centre before travelling.',
        my: 'အသင်း၏ ဖော်ပြချက်အရ အလှူရှင်များ၏ ပံ့ပိုးမှုဖြင့် အစားအသောက်နှင့် နေရာထိုင်ခင်းကို အခမဲ့ စီစဉ်ပေးပါသည်။ ကိုယ်ပိုင်အသုံးအဆောင်၊ ခရီးစရိတ်နှင့် အခြားကုန်ကျစရိတ်များကို မိမိဘာသာ ကျခံရပါမည်။ မလာမီ လက်ရှိအစီအစဉ်ကို ရိပ်သာထံ အတည်ပြုမေးမြန်းပါ။',
      },
    },
    {
      id: 'packing',
      category: 'daily-life',
      question: { en: 'What should I bring with me?', my: 'ဘာတွေ ယူဆောင်လာသင့်ပါသလဲ။' },
      answer: {
        en: 'Read the monastery’s general information and rules before packing, then ask this centre about any local differences. Pyin Oo Lwin is in the highlands and is cooler than the main centre, so plan for the weather.',
        my: 'ပစ္စည်းမပြင်ဆင်မီ ကျောင်း၏ အထွေထွေအချက်အလက်နှင့် စည်းကမ်းများကို ဖတ်ရှုပြီး ဤရိပ်သာအတွက် ကွာခြားချက်များရှိမရှိ မေးမြန်းပါ။ ပြင်ဦးလွင်သည် တောင်ပေါ်ဒေသဖြစ်၍ အဓိကရိပ်သာထက် ပိုအေးသောကြောင့် ရာသီဥတုနှင့် လိုက်ဖက်အောင် ပြင်ဆင်ပါ။',
      },
    },
    {
      id: 'arrival',
      category: 'planning',
      question: {
        en: 'Which airport is closest to the centre?',
        my: 'ရိပ်သာနှင့် အနီးဆုံးလေဆိပ်က ဘယ်လေဆိပ်ပါလဲ။',
      },
      answer: {
        en: 'Mandalay International Airport is the nearest airport listed by the centre. After your application is approved, contact the centre for directions and help planning your arrival.',
        my: 'ရိပ်သာ၏ ဖော်ပြချက်အရ မန္တလေးအပြည်ပြည်ဆိုင်ရာလေဆိပ်သည် အနီးဆုံးဖြစ်ပါသည်။ လျှောက်လွှာ အတည်ပြုချက်ရပြီးနောက် လမ်းညွှန်နှင့် ရောက်ရှိမည့်အစီအစဉ်အတွက် ရိပ်သာကို ဆက်သွယ်ပါ။',
      },
    },
    {
      id: 'approval',
      category: 'planning',
      question: {
        en: 'Can I arrive without an approved application?',
        my: 'လျှောက်လွှာ အတည်ပြုချက်မရဘဲ လာရောက်နိုင်ပါသလား။',
      },
      answer: {
        en: 'Please apply in advance and wait for the centre’s confirmation before arriving. Accommodation is subject to availability, and the centre asks visitors not to arrive unannounced.',
        my: 'ကြိုတင်လျှောက်ထားပြီး ရိပ်သာ၏ အတည်ပြုချက်ရရှိသည်အထိ စောင့်ဆိုင်းပါ။ နေရာထိုင်ခင်းမှာ လစ်လပ်မှုအပေါ် မူတည်သဖြင့် ကြိုတင်အကြောင်းမကြားဘဲ မလာရောက်ရန် ရိပ်သာက မေတ္တာရပ်ခံထားပါသည်။',
      },
    },
    {
      id: 'visa',
      category: 'planning',
      question: {
        en: 'Who can I ask about visa documentation?',
        my: 'ဗီဇာအတွက် လိုအပ်သည့် စာရွက်စာတမ်းများကို ဘယ်မှာ မေးမြန်းနိုင်ပါသလဲ။',
      },
      answer: {
        en: 'Contact the centre directly about the documentation it can provide after reviewing your application. Check current entry and visa requirements with the relevant Myanmar embassy or consulate before making travel arrangements.',
        my: 'လျှောက်လွှာစိစစ်ပြီးနောက် ရိပ်သာဘက်မှ ပေးနိုင်သော စာရွက်စာတမ်းများအတွက် ရိပ်သာကို တိုက်ရိုက်ဆက်သွယ်ပါ။ ခရီးမစီစဉ်မီ လက်ရှိဝင်ခွင့်နှင့် ဗီဇာလိုအပ်ချက်များကို သက်ဆိုင်ရာ မြန်မာသံရုံး သို့မဟုတ် ကောင်စစ်ဝန်ရုံးတွင် စုံစမ်းပါ။',
      },
    },
  ]

export const resources = [
  {
    name: { en: 'Pa-Auk Tawya Forest Monastery', my: 'ဖားအောက်တောရ စာသင်တိုက်' },
    description: {
      en: 'Explore the main monastery, the meditation tradition, and general information for practitioners.',
      my: 'မူလကျောင်း၊ ကမ္မဋ္ဌာန်းအစဉ်အလာနှင့် ယောဂီများအတွက် အထွေထွေအချက်အလက်များကို လေ့လာပါ။',
    },
    url: 'https://www.paaukforestmonastery.org',
    kind: 'MONASTERY',
  },
  {
    name: { en: 'Pa-Auk Meditation Centre, Singapore', my: 'ဖားအောက် တရားရိပ်သာ၊ စင်ကာပူ' },
    description: {
      en: 'Find information about the Pa-Auk meditation community and activities in Singapore.',
      my: 'စင်ကာပူရှိ ဖားအောက်တရားရိပ်သာနှင့် တရားအားထုတ်ရေး လှုပ်ရှားမှုများကို လေ့လာပါ။',
    },
    url: 'https://www.pamc.org.sg',
    kind: 'MEDITATION CENTRE',
  },
  {
    name: { en: 'Pa-Auk Society on Facebook', my: 'ဖားအောက်အသင်း၏ Facebook စာမျက်နှာ' },
    description: {
      en: 'Visit the society’s Facebook page for posts and announcements from the community.',
      my: 'အသင်း၏ သတင်းများနှင့် ကြေညာချက်များအတွက် Facebook စာမျက်နှာကို ကြည့်ရှုပါ။',
    },
    url: 'https://www.facebook.com/paauksociety',
    kind: 'COMMUNITY',
  },
]
