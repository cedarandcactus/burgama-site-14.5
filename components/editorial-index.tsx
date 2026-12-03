import Link from '@/components/transition-link'
import { PageHero } from '@/components/page-hero'
import { ResearchCard } from '@/components/research-card'
import { SectionRise } from '@/components/home/section-rise'
import { SiteFooter } from '@/components/site-footer'
import { calculatorPath, calculators } from '@/lib/calculators'
import { CircularArrowIcon } from '@/components/circular-arrow-icon'
import { getResearchIndexIdeas } from '@/lib/editorial'
import styles from './research-index.module.css'

export function EditorialIndex() {
  const orderedIdeas = getResearchIndexIdeas()
  const articleRows = Array.from({ length: Math.ceil(orderedIdeas.length / 2) }, (_, index) => orderedIdeas.slice(index * 2, index * 2 + 2))

  return (
    <div className="studio-page">
      <PageHero
        variant="centered"
        wordmark="Research into the decisions behind better digital work."
        titleId="research-title"
        surface="navy"
        nextSurface="powder"
        intro={['Practical observations and analysis from our work on websites, ecommerce, and search. What we test, what we question, and how it informs the next decision.']}
      />
      <section className="studio-band" data-surface="powder" aria-label="Research">
        <div className={`studio-width ${styles.tools}`}>
          <h2 className="font-serif">Free calculators</h2>
          <ul className={styles.toolList}>
            {calculators.map(calculator => (
              <li key={calculator.slug}>
                <Link href={calculatorPath(calculator.slug)} className={styles.toolLink}>
                  <h3 className="font-serif">{calculator.name}</h3>
                  <p>{calculator.deck}</p>
                  <span className={styles.toolAction}>open the calculator<span className={`arrow-capsule ${styles.toolArrow}`} aria-hidden="true"><CircularArrowIcon /></span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <h2 className={`font-serif ${styles.articlesHeading}`}>Articles</h2>
        <div className={`studio-width ${styles.ideaRows}`}>
          {articleRows.map((row, index) => (
            <ul key={row[0].slug} className={styles.ideaRow} data-emphasis={index === 0 ? 'lead' : 'standard'} data-single={row.length === 1 || undefined}>
              {row.map(idea => (
                <li key={idea.slug}><ResearchCard idea={idea} /></li>
              ))}
            </ul>
          ))}
        </div>
        <SectionRise surface="powder-deep" direction="left" />
      </section>
      <SiteFooter enquiryHeading="Tell us what you’re thinking" />
    </div>
  )
}
