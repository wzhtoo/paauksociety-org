import { publicSections } from '../content'
import { useLanguage } from '../i18n'
import { VisitBanner } from '../components'
import { Home } from './Home'
import { About, Contact, Faq, Pariyatti, Resources } from './Pages'

const sections = {
  home: Home,
  about: About,
  pariyatti: Pariyatti,
  faq: Faq,
  links: Resources,
  contact: Contact,
}

export function SinglePage() {
  const { localize } = useLanguage()
  return (
    <>
      {publicSections.map((section) => {
        const Content = sections[section.id]
        return (
          <section
            key={section.id}
            id={section.id}
            className="public-section"
            tabIndex={-1}
            aria-label={localize(section.title)}
          >
            <Content />
          </section>
        )
      })}
      <VisitBanner />
    </>
  )
}
