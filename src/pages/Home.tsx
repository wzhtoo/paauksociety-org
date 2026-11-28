import { Link } from 'react-router'
import { BookOpen, ChevronDown, MapPin } from 'lucide-react'
import { Accordion, Eyebrow, Principles, VisitBanner } from '../components'
import { faqs } from '../content'
import { useLanguage } from '../i18n'

export function Home() {
  const { localize, t } = useLanguage()
  return (
    <>
      <section className="home-hero">
        <img
          src="/images/sima-hall.jpg"
          className="hero-photo"
          alt={t(
            'The golden-roofed Sīmā Hall at Pa-Auk Tawya, Pyin Oo Lwin',
            'ပြင်ဦးလွင် ဖားအောက်တောရ၏ ရွှေရောင်အမိုးဖြင့် သိမ်ကျောင်းတော်',
          )}
          fetchPriority="high"
          width="1920"
          height="1222"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <Eyebrow light>{t('WELCOME TO PA-AUK TAWYA', 'ဖားအောက်တောရမှ ကြိုဆိုပါ၏')}</Eyebrow>
          <h1>
            {t('A quiet place.', 'အေးချမ်းသောနေရာ။')}
            <br />
            <em>{t('A clearer mind.', 'ကြည်လင်သောစိတ်။')}</em>
          </h1>
          <p>
            {t(
              'A place to step away from the everyday, study the Dhamma, and cultivate the path of meditation.',
              'နေ့စဉ်ဘဝမှ ခေတ္တအနားယူကာ တရားဓမ္မကို လေ့လာပြီး ကမ္မဋ္ဌာန်းကျင့်စဉ်ကို ပွားများအားထုတ်ရာ။',
            )}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/application" className="button button-primary">
              {t('Begin your journey', 'တရားအားထုတ်ရန် လျှောက်ထားမည်')}
            </Link>
            <Link to="/about" className="hero-secondary">
              {t('Discover our society', 'အသင်းအကြောင်း လေ့လာမည်')}
            </Link>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>
            <MapPin size={15} aria-hidden="true" />
            {t('PYIN OO LWIN · MYANMAR', 'ပြင်ဦးလွင် · မြန်မာနိုင်ငံ')}
          </span>
          <a href="#welcome">
            {t('A little about us', 'အသင်းအကြောင်း အကျဉ်း')}
            <ChevronDown size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="welcome" className="section-pad welcome-section">
        <div className="container welcome-grid">
          <div className="welcome-copy">
            <Eyebrow>{t('ROOTED IN THE DHAMMA', 'တရားဓမ္မကို အခြေခံ၍')}</Eyebrow>
            <h2>
              {t('A sincere welcome.', 'လှိုက်လှဲစွာ ကြိုဆိုပါ၏။')}
              <br />
              <span className="muted-heading">{t('A meaningful path.', 'အနှစ်သာရရှိသော လမ်းခရီး။')}</span>
            </h2>
            <p>
              {t(
                'The International Pa-Auk Tawya Society supports a place for those with a sincere wish to learn and practise the Buddha’s teaching.',
                'အပြည်ပြည်ဆိုင်ရာ ဖားအောက်တောရအသင်းသည် ဗုဒ္ဓတရားတော်ကို အလေးအနက် လေ့လာကျင့်ကြံလိုသူများအတွက် ပံ့ပိုးကူညီလျက်ရှိပါသည်။',
              )}
            </p>
            <p>
              {t(
                'Under the guidance of the Most Venerable Pa-Auk Tawya Sayadaw Bhaddanta U Āciṇṇa and the Board of Saṅgha Mahānāyaka, the society assists the meditation centre in Pyin Oo Lwin, Myanmar.',
                'အသင်းသည် အလွန်ကြည်ညိုဖွယ် ဖားအောက်တောရဆရာတော် ဘဒ္ဒန္တဦးအာစိဏ္ဏနှင့် သံဃမဟာနာယကအဖွဲ့၏ ဩဝါဒခံယူကာ ပြင်ဦးလွင်ရှိ တရားရိပ်သာကို ပံ့ပိုးကူညီပါသည်။',
              )}
            </p>
            <Link to="/about" className="text-link">
              {t('Get to know Pa-Auk Society', 'ဖားအောက်အသင်းအကြောင်း ပိုမိုလေ့လာရန်')}
            </Link>
          </div>
          <figure className="welcome-photo">
            <img
              src="/images/forest-kutis.jpg"
              alt={t(
                'Meditation dwellings surrounded by the green grounds of the centre',
                'ရိပ်သာဝန်းအတွင်း သစ်ပင်စိမ်းများ ဝန်းရံနေသော တရားအားထုတ်ရာ ကုဋီများ',
              )}
              loading="lazy"
              width="1920"
              height="1080"
            />
            <figcaption>
              <span className="caption-line" />
              {t('Space for stillness. Room for practice.', 'တိတ်ဆိတ်အေးချမ်းစွာ ကျင့်ကြံအားထုတ်ရာ။')}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="principles-section">
        <div className="container">
          <Principles />
        </div>
      </section>

      <section className="section-pad pathways">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>{t('STUDY. PRACTISE. UNDERSTAND.', 'သင်ယူ။ ကျင့်ကြံ။ သိမြင်။')}</Eyebrow>
              <h2>{t('The teaching, brought to life.', 'လက်တွေ့ဘဝထဲက တရားဓမ္မ။')}</h2>
            </div>
            <p>
              {t(
                'Learning and meditation, together on the path of Dhamma.',
                'တရားဓမ္မခရီးတွင် သင်ယူခြင်းနှင့် တရားအားထုတ်ခြင်းကို အတူတကွ ပွားများခြင်း။',
              )}
            </p>
          </div>
          <div className="pathway-grid">
            <article className="pathway-card">
              <Link to="/application" className="pathway-image" tabIndex={-1} aria-hidden="true">
                <img
                  src="/images/forest-kutis.jpg"
                  alt=""
                  loading="lazy"
                  width="1920"
                  height="1080"
                />
              </Link>
              <div className="pathway-copy">
                <span className="small-label">
                  {t('PAṬIPATTI · PRACTICE', 'ပဋိပတ္တိ · ကျင့်ကြံခြင်း')}
                </span>
                <h3>{t('Time to turn inward.', 'မိမိစိတ်ကို ရှုမြင်ချိန်။')}</h3>
                <p>
                  {t(
                    'Settle into a setting dedicated to meditation, with individual guidance according to your progress.',
                    'မိမိ၏ တိုးတက်မှုအလိုက် တစ်ဦးချင်း လမ်းညွှန်မှုကို ရယူ၍ တရားအားထုတ်ရန် ရည်စူးထားသော နေရာတွင် ကျင့်ကြံပါ။',
                  )}
                </p>
                <Link to="/application" className="text-link">
                  {t('Explore meditation stays', 'တရားအားထုတ်နေထိုင်ရန် လေ့လာမည်')}
                </Link>
              </div>
            </article>
            <article className="pathway-card">
              <Link to="/pariyatti" className="pathway-image" tabIndex={-1} aria-hidden="true">
                <img
                  src="/images/pariyatti-study.jpg"
                  alt=""
                  loading="lazy"
                  width="1600"
                  height="900"
                />
              </Link>
              <div className="pathway-copy">
                <span className="small-label">{t('PARIYATTI · STUDY', 'ပရိယတ္တိ · သင်ယူခြင်း')}</span>
                <h3>{t('Wisdom through learning.', 'သင်ယူမှုမှသည် ဉာဏ်ပညာဆီ။')}</h3>
                <p>
                  {t(
                    'Discover the academy’s vision for monastic education, bringing together Pāli studies and practical training.',
                    'ပါဠိစာပေလေ့လာခြင်းနှင့် လက်တွေ့ကျင့်ကြံမှုကို ပေါင်းစပ်ထားသည့် သံဃာ့ပညာရေး ရည်မှန်းချက်ကို လေ့လာပါ။',
                  )}
                </p>
                <Link to="/pariyatti" className="text-link">
                  {t('Discover Pariyatti education', 'ပရိယတ္တိပညာရေးကို လေ့လာမည်')}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="preparation-section">
        <div className="container preparation-grid">
          <div>
            <Eyebrow>{t('BEFORE YOU ARRIVE', 'မလာရောက်မီ သိထားရန်')}</Eyebrow>
            <h2>{t('A considered beginning.', 'ကြိုတင်ပြင်ဆင်၍ အစပြုပါ။')}</h2>
            <p>
              {t(
                'A little preparation helps you give your full attention to practice. Start with the essentials for your stay.',
                'ကြိုတင်ပြင်ဆင်ထားခြင်းက တရားအားထုတ်မှုကို အပြည့်အဝ အာရုံစိုက်နိုင်စေပါသည်။ နေထိုင်မှုအတွက် အခြေခံအချက်များကို လေ့လာပါ။',
              )}
            </p>
            <Link to="/faq" className="text-link">
              {t('Read the visitor guide', 'ဧည့်သည်လမ်းညွှန်ကို ဖတ်ရန်')}
            </Link>
            <div className="guide-note">
              <BookOpen size={23} strokeWidth={1.4} aria-hidden="true" />
              <p>
                {t(
                  'Please apply ahead of your visit and wait for the centre’s approval before travelling.',
                  'မလာရောက်မီ ကြိုတင်လျှောက်ထားပြီး ခရီးမထွက်မီ ရိပ်သာ၏ အတည်ပြုချက်ကို စောင့်ဆိုင်းပေးပါ။',
                )}
              </p>
            </div>
          </div>
          <div>
            {[faqs[0], faqs[1], faqs[5]].map((faq) => (
              <Accordion key={faq.id} id={`home-${faq.id}`} question={localize(faq.question)}>
                {localize(faq.answer)}
              </Accordion>
            ))}
          </div>
        </div>
      </section>
      <VisitBanner />
    </>
  )
}
