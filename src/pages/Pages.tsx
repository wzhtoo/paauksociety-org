import { useState } from 'react'
import { Link } from 'react-router'
import { BookOpen, ExternalLink, HeartHandshake, Mail, MapPin, Phone, Search } from 'lucide-react'
import { Accordion, Eyebrow, PageIntro } from '../components'
import { contact, faqCategories, faqs, resources, sectionHref } from '../content'
import type { FaqCategory } from '../content'
import { useLanguage } from '../i18n'

export function About() {
  const { t } = useLanguage()
  return (
    <>
      <PageIntro
        headingLevel={2}
        eyebrow={t('OUR SOCIETY', 'အသင်းအကြောင်း')}
        title={t('In service of the Dhamma.', 'တရားဓမ္မအတွက် ပံ့ပိုးကူညီခြင်း။')}
        image="/images/sima-hall.jpg"
      >
        {t(
          'A community supporting sincere study, dedicated practice, and the Buddha’s teaching.',
          'အလေးအနက် သင်ယူခြင်း၊ စူးစိုက်ကျင့်ကြံခြင်းနှင့် ဗုဒ္ဓတရားတော်အတွက် ပံ့ပိုးကူညီသော အသင်းအဖွဲ့။',
        )}
      </PageIntro>
      <section className="section-pad">
        <div className="container about-grid">
          <div className="emblem-panel">
            <img
              src="/images/asoka-lions.png"
              alt={t(
                'The Asoka Lions emblem used by Pa-Auk Society',
                'ဖားအောက်အသင်း အသုံးပြုသော အသောကခြင်္သေ့တံဆိပ်',
              )}
              width="127"
              height="300"
            />
            <span>
              INTERNATIONAL
              <br />
              PA-AUK TAWYA SOCIETY
            </span>
          </div>
          <div className="prose-copy">
            <Eyebrow>{t('A SOLEMN WELCOME', 'လှိုက်လှဲစွာ ကြိုဆိုပါ၏')}</Eyebrow>
            <h2>
              {t('Rooted in tradition.', 'အစဉ်အလာကို အခြေခံ၍။')}
              <br />
              {t('Dedicated to practice.', 'ကျင့်ကြံမှုကို ရည်စူးလျက်။')}
            </h2>
            <p>
              {t(
                'The International Pa-Auk Tawya Society (IPTS) supports the learning and practice of the Buddha’s teaching. Its work is carried out under the auspices of the Most Venerable Pa-Auk Tawya Sayadaw Bhaddanta U Āciṇṇa and the Board of Saṅgha Mahānāyaka.',
                'အပြည်ပြည်ဆိုင်ရာ ဖားအောက်တောရအသင်း (IPTS) သည် ဗုဒ္ဓတရားတော်ကို လေ့လာကျင့်ကြံနိုင်ရန် ပံ့ပိုးကူညီပါသည်။ အလွန်ကြည်ညိုဖွယ် ဖားအောက်တောရဆရာတော် ဘဒ္ဒန္တဦးအာစိဏ္ဏနှင့် သံဃမဟာနာယကအဖွဲ့၏ ဩဝါဒအောက်တွင် ဆောင်ရွက်ပါသည်။',
              )}
            </p>
            <p>
              {t(
                'The society’s published introduction describes its role in assisting Pa-Auk Tawya Meditation Centre in Pyin Oo Lwin. The centre welcomes people who are committed to learning and practising the Dhamma.',
                'အသင်း၏ မိတ်ဆက်ဖော်ပြချက်အရ ပြင်ဦးလွင် ဖားအောက်တောရတရားရိပ်သာကို ပံ့ပိုးကူညီလျက်ရှိပါသည်။ ရိပ်သာသည် တရားဓမ္မကို အလေးအနက် လေ့လာကျင့်ကြံလိုသူများကို ကြိုဆိုပါသည်။',
              )}
            </p>
            <Link to={sectionHref('contact')} className="text-link">
              {t('Connect with the centre', 'ရိပ်သာကို ဆက်သွယ်ရန်')}
            </Link>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container location-feature">
          <img
            src="/images/forest-kutis.jpg"
            alt={t(
              'The peaceful grounds and meditation dwellings at the centre',
              'ရိပ်သာ၏ အေးချမ်းသော ဝန်းကျင်နှင့် တရားအားထုတ်ရာ ကုဋီများ',
            )}
            loading="lazy"
          />
          <div>
            <Eyebrow>{t('OUR HOME IN MYANMAR', 'မြန်မာနိုင်ငံရှိ ရိပ်သာ')}</Eyebrow>
            <h2>{t('A setting for stillness.', 'အေးချမ်းမှုကို ရှာဖွေရာ။')}</h2>
            <p>
              {t(
                'In the highlands of Pyin Oo Lwin, the centre offers a setting dedicated to meditation. Instruction is tailored to each practitioner’s progress, alongside shared meditation sittings.',
                'ပြင်ဦးလွင် တောင်ပေါ်ဒေသရှိ ရိပ်သာသည် တရားအားထုတ်ရန် ရည်စူးထားသော နေရာဖြစ်ပါသည်။ အဖွဲ့လိုက် တရားထိုင်ခြင်းနှင့်အတူ ယောဂီတစ်ဦးချင်း၏ တိုးတက်မှုအလိုက် လမ်းညွှန်သင်ကြားပေးပါသည်။',
              )}
            </p>
            <Link to={sectionHref('faq')} className="text-link">
              {t('What to know before visiting', 'မလာရောက်မီ သိထားရန်')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export { ApplicationForm as Application } from '../application/ApplicationForm'

export function Pariyatti() {
  const { t } = useLanguage()
  return (
    <>
      <PageIntro
        headingLevel={2}
        eyebrow={t('PARIYATTI EDUCATION', 'ပရိယတ္တိပညာရေး')}
        title={t('Learning with purpose.', 'ရည်ရွယ်ချက်ဖြင့် သင်ယူခြင်း။')}
        image="/images/pariyatti-study.jpg"
      >
        {t(
          'Pa-Auk Tawya Academy of Buddha’s Teaching — bringing study and practice together.',
          'ဖားအောက်တောရ ဗုဒ္ဓတရားတော်ဆိုင်ရာ အကယ်ဒမီ — သင်ယူမှုနှင့် ကျင့်ကြံမှုကို ပေါင်းစပ်ခြင်း။',
        )}
      </PageIntro>
      <section className="section-pad">
        <div className="container learning-grid">
          <div className="prose-copy">
            <Eyebrow>{t('THE VISION', 'ရည်မှန်းချက်')}</Eyebrow>
            <h2>
              {t('Understanding the teaching.', 'တရားတော်ကို နားလည်၍။')}
              <br />
              <span className="muted-heading">{t('Living its wisdom.', 'ဉာဏ်ပညာဖြင့် ကျင့်ကြံရန်။')}</span>
            </h2>
            <p>
              {t(
                'The academy’s vision is to nurture young monastics through both Pariyatti, the study of the teaching, and Paṭipatti, its practice. The project aspires to develop capable practitioners who can also share the Dhamma.',
                'အကယ်ဒမီ၏ ရည်မှန်းချက်မှာ သံဃာငယ်များအား ပရိယတ္တိသင်ယူမှုနှင့် ပဋိပတ္တိကျင့်ကြံမှု နှစ်ရပ်လုံးဖြင့် ပျိုးထောင်ရန်ဖြစ်ပါသည်။ မိမိကိုယ်တိုင် ကျင့်ကြံနိုင်ပြီး တရားဓမ္မကိုလည်း ပြန့်ပွားအောင် ဆောင်ရွက်နိုင်သူများ ဖြစ်လာစေရန် ရည်ရွယ်ပါသည်။',
              )}
            </p>
            <p>
              {t(
                'Its aims include studying and translating the Pāli Tipiṭaka, developing the spirit of the Saṅgha, and drawing on Myanmar’s monastic training tradition. Morality, concentration, and wisdom are at the heart of this education.',
                'ပါဠိတိပိဋကကို လေ့လာဘာသာပြန်ခြင်း၊ သံဃာ့စိတ်ဓာတ်ကို ပျိုးထောင်ခြင်းနှင့် မြန်မာ့သံဃာ့ပညာရေး အစဉ်အလာကို အခြေခံခြင်းတို့ ပါဝင်ပါသည်။ ဤပညာရေး၏ အဓိကမှာ သီလ၊ သမာဓိနှင့် ပညာတို့ ဖြစ်ပါသည်။',
              )}
            </p>
          </div>
          <figure className="learning-photo">
            <img
              src="/images/pariyatti-life.jpg"
              alt={t(
                'Young monastics taking part in life at the Pa-Auk academy',
                'ဖားအောက်အကယ်ဒမီရှိ သံဃာငယ်များ၏ ကျောင်းတွင်းဘဝ',
              )}
              loading="lazy"
            />
            <figcaption>
              {t('Pariyatti and Paṭipatti, learned together.', 'ပရိယတ္တိနှင့် ပဋိပတ္တိကို အတူတကွ သင်ယူကျင့်ကြံခြင်း။')}
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="quiet-callout">
        <div className="container">
          <BookOpen
            className="mx-auto mb-5 text-wine"
            size={32}
            strokeWidth={1.2}
            aria-hidden="true"
          />
          <h2>{t('Learn more about the academy.', 'အကယ်ဒမီအကြောင်း ပိုမိုလေ့လာရန်။')}</h2>
          <p>
            {t(
              'Contact the society for further information about Pariyatti education.',
              'ပရိယတ္တိပညာရေးအကြောင်း အသေးစိတ်သိရှိရန် အသင်းကို ဆက်သွယ်မေးမြန်းပါ။',
            )}
          </p>
          <Link to={sectionHref('contact')} className="button button-primary">
            {t('Get in touch', 'ဆက်သွယ်ရန်')}
          </Link>
        </div>
      </section>
    </>
  )
}

export function Faq() {
  const { localize, t } = useLanguage()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'all' | FaqCategory>('all')
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filtered = faqs.filter(
    (faq) =>
      (category === 'all' || faq.category === category) &&
      `${localize(faq.question)} ${localize(faq.answer)}`
        .toLocaleLowerCase()
        .includes(normalizedQuery),
  )

  return (
    <>
      <PageIntro
        headingLevel={2}
        eyebrow={t('THE VISITOR GUIDE', 'ဧည့်သည်လမ်းညွှန်')}
        title={t('Come prepared. Be present.', 'ကြိုတင်ပြင်ဆင်၍ ရောက်လာပါ။')}
      >
        {t(
          'Practical answers to help you prepare for your meditation stay.',
          'တရားအားထုတ်နေထိုင်မှုအတွက် ကြိုတင်ပြင်ဆင်နိုင်ရန် အသုံးဝင်သော အဖြေများ။',
        )}
      </PageIntro>
      <section className="section-pad">
        <div className="container faq-layout">
          <aside>
            <Eyebrow>{t('GOOD TO KNOW', 'သိထားသင့်သော အချက်များ')}</Eyebrow>
            <h2>{t('A little clarity.', 'သိလိုသမျှအတွက်။')}</h2>
            <p>
              {t(
                'Find answers about practice, planning, and life at the centre.',
                'တရားအားထုတ်မှု၊ ခရီးစီစဉ်မှုနှင့် ရိပ်သာတွင်းနေထိုင်မှုတို့အတွက် အဖြေများကို ရှာဖွေပါ။',
              )}
            </p>
            <div className="guide-note">
              <BookOpen size={23} strokeWidth={1.4} aria-hidden="true" />
              <p>
                {t(
                  'Please apply ahead of your visit and wait for the centre’s approval before travelling.',
                  'မလာရောက်မီ ကြိုတင်လျှောက်ထားပြီး ခရီးမထွက်မီ ရိပ်သာ၏ အတည်ပြုချက်ကို စောင့်ဆိုင်းပေးပါ။',
                )}
              </p>
            </div>
            <div className="faq-help">
              <HeartHandshake size={26} strokeWidth={1.3} aria-hidden="true" />
              <h3>{t('Still have a question?', 'ထပ်မံမေးမြန်းလိုပါသလား။')}</h3>
              <p>
                {t(
                  'For individual arrangements, please speak with the centre.',
                  'တစ်ဦးချင်းအစီအစဉ်များအတွက် ရိပ်သာကို ဆက်သွယ်မေးမြန်းပါ။',
                )}
              </p>
              <Link to={sectionHref('contact')} className="text-link">
                {t('Contact us', 'ဆက်သွယ်ရန်')}
              </Link>
            </div>
          </aside>
          <div>
            <label className="search-box">
              <Search size={20} aria-hidden="true" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                placeholder={t('Search your question…', 'မေးခွန်း ရှာဖွေရန်…')}
                aria-label={t('Search frequently asked questions', 'မေးလေ့ရှိသော မေးခွန်းများကို ရှာဖွေရန်')}
              />
            </label>
            <div
              className="faq-filters"
              role="group"
              aria-label={t('Filter questions by topic', 'ခေါင်းစဉ်အလိုက် မေးခွန်းရွေးရန်')}
            >
              {faqCategories.map((item) => (
                <button
                  key={item.id}
                  aria-pressed={category === item.id}
                  className={category === item.id ? 'selected' : ''}
                  onClick={() => setCategory(item.id)}
                >
                  {localize(item.label)}
                </button>
              ))}
            </div>
            <p className="results-count" role="status" aria-live="polite">
              {t(
                filtered.length === 1 ? '{count} question' : '{count} questions',
                'မေးခွန်း {count} ခု',
              ).replace('{count}', String(filtered.length))}
            </p>
            <div className="faq-results">
              {filtered.length > 0 ? (
                filtered.map((faq) => (
                  <Accordion key={faq.id} id={faq.id} question={localize(faq.question)}>
                    {localize(faq.answer)}
                  </Accordion>
                ))
              ) : (
                <div className="empty-state">
                  <Search size={30} aria-hidden="true" />
                  <h3>{t('No matching questions', 'ကိုက်ညီသော မေးခွန်းမတွေ့ပါ')}</h3>
                  <p>
                    {t(
                      'Try a different keyword or show all questions.',
                      'အခြားစကားလုံးဖြင့် ရှာဖွေပါ သို့မဟုတ် မေးခွန်းအားလုံးကို ကြည့်ပါ။',
                    )}
                  </p>
                  <button
                    className="button button-outline"
                    onClick={() => {
                      setQuery('')
                      setCategory('all')
                    }}
                  >
                    {t('Show all questions', 'မေးခွန်းအားလုံးကို ပြရန်')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function Contact() {
  const { localize, t } = useLanguage()
  return (
    <>
      <PageIntro
        headingLevel={2}
        eyebrow={t('CONTACT US', 'ဆက်သွယ်ရန်')}
        title={t('Let’s begin a conversation.', 'သိလိုသည်များကို မေးမြန်းပါ။')}
        image="/images/sima-hall.jpg"
      >
        {t(
          'For questions about your visit, the practice, or the society, reach out to the centre.',
          'လာရောက်မှု၊ တရားအားထုတ်မှု သို့မဟုတ် အသင်းအကြောင်းအတွက် ရိပ်သာကို ဆက်သွယ်နိုင်ပါသည်။',
        )}
      </PageIntro>
      <section className="section-pad">
        <div className="container contact-grid">
          <div>
            <Eyebrow>{t('WE’RE HERE TO HELP', 'ကူညီဖြေကြားရန် အသင့်ရှိပါသည်')}</Eyebrow>
            <h2>{t('Get in touch.', 'ဆက်သွယ်မေးမြန်းရန်။')}</h2>
            <div className="contact-method">
              <Phone size={24} strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h3>{t('Call the centre', 'ဖုန်းဖြင့် ဆက်သွယ်ရန်')}</h3>
                {contact.phones.map((phone) => (
                  <a key={phone.href} href={phone.href}>
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
            <div className="contact-method">
              <Mail size={24} strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h3>{t('Write to us', 'အီးမေးလ်ပို့ရန်')}</h3>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
            </div>
            <div className="contact-method">
              <MapPin size={24} strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h3>{t('Find the centre', 'ရိပ်သာတည်နေရာ')}</h3>
                <address>{localize(contact.address)}</address>
                <a
                  className="text-link inline-flex items-center gap-2"
                  href={contact.map}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('Open in Google Maps', 'Google Maps တွင် ကြည့်ရန်')}
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <aside className="contact-visual">
            <img
              src="/images/forest-kutis.jpg"
              alt={t(
                'Green surroundings and meditation dwellings at Pa-Auk Tawya',
                'ဖားအောက်တောရရှိ စိမ်းလန်းသော ပတ်ဝန်းကျင်နှင့် တရားအားထုတ်ရာ ကုဋီများ',
              )}
              loading="lazy"
            />
            <div>
              <span className="small-label">{t('PYIN OO LWIN, MYANMAR', 'ပြင်ဦးလွင်၊ မြန်မာနိုင်ငံ')}</span>
              <h3>{t('Your visit begins with an application.', 'လာရောက်မှုအတွက် ကြိုတင်လျှောက်ထားပါ။')}</h3>
              <p>
                {t(
                  'Please wait for approval from the centre before travelling. We look forward to welcoming sincere practitioners.',
                  'ခရီးမထွက်မီ ရိပ်သာ၏ အတည်ပြုချက်ကို စောင့်ဆိုင်းပေးပါ။ အလေးအနက် တရားအားထုတ်လိုသူများကို ကြိုဆိုပါသည်။',
                )}
              </p>
              <Link to="/application" className="button button-primary">
                {t('View application guidance', 'လျှောက်ထားရန် လမ်းညွှန်ကို ကြည့်မည်')}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

export function Resources() {
  const { localize, t } = useLanguage()
  return (
    <>
      <PageIntro
        headingLevel={2}
        eyebrow={t('DHAMMA CONNECTIONS', 'ဓမ္မဆိုင်ရာ လင့်ခ်များ')}
        title={t('A wider community.', 'ကျယ်ပြန့်သော ဓမ္မအသိုင်းအဝိုင်း။')}
      >
        {t(
          'Continue exploring through the organisations linked by Pa-Auk Society.',
          'ဖားအောက်အသင်းမှ ချိတ်ဆက်ဖော်ပြထားသော အဖွဲ့အစည်းများမှတစ်ဆင့် ဆက်လက်လေ့လာပါ။',
        )}
      </PageIntro>
      <section className="section-pad">
        <div className="container resource-list">
          {resources.map((resource) => (
            <article key={resource.url}>
              <span className="small-label">{t(resource.kind)}</span>
              <div>
                <h2>{localize(resource.name)}</h2>
                <p>{localize(resource.description)}</p>
              </div>
              <a
                href={resource.url}
                className="button button-outline"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('Visit', 'ကြည့်ရန်')} ${localize(resource.name)}`}
              >
                {t('Visit website', 'ဝက်ဘ်ဆိုက်သို့')}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
