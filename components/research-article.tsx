import { ResearchCard } from '@/components/research-card'
import { SectionRise } from '@/components/home/section-rise'
import cards from './research-index.module.css'
import { CircularArrowIcon } from '@/components/circular-arrow-icon'
import { DirectionLink } from '@/components/direction-link'
import Link from '@/components/transition-link'
import { PageHero } from '@/components/page-hero'
import { SiteFooter } from '@/components/site-footer'
import { getIdeaReadingTime, ideas, type IdeaPost } from '@/lib/editorial'
import styles from './research-article.module.css'

export function ResearchArticle({ idea }: { idea: IdeaPost }) {
  const currentIndex = ideas.findIndex(entry => entry.slug === idea.slug)
  const related = Array.from({ length: Math.min(3, ideas.length - 1) }, (_, offset) => ideas[(currentIndex + offset + 1) % ideas.length])

  return (
    <div className="studio-page">
      <article aria-labelledby="article-title">
        <PageHero variant="centered" wordmark={idea.title} titleId="article-title" compact surface="navy" nextSurface="powder" intro={[idea.deck]} breadcrumbLabel="Back to Research" breadcrumb={<DirectionLink href="/research" direction="left" label="Research" />} metadata={<><p className="brand-category">{idea.categories[0]}</p><p>{getIdeaReadingTime(idea)} min read</p></>} />
        <div className="studio-band" data-surface="powder">
          <div className={`studio-reading ${styles.articleBody}`}>
            {idea.body.map((paragraph, index) => <p key={`${idea.slug}-${index}`}>{paragraph}</p>)}
            <div className="studio-actions">
              <Link href={idea.internalLink.href} className={`pill ${styles.internalLink}`}><span>{idea.internalLink.label}</span><CircularArrowIcon className={styles.inlineArrow} /></Link>
            </div>
            <details className={styles.sources}>
              <summary>Sources and further reading</summary>
              <ul>{idea.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul>
            </details>
          </div>
        </div>
      </article>
      <section className="studio-band" data-surface="navy" aria-labelledby="more-research-title">
        <div className="studio-width">
          <h2 id="more-research-title" className={`${cards.articlesHeading} font-serif`}>More research.</h2>
          <ul className={cards.ideaList}>{related.slice(0, 2).map(entry => <li key={entry.slug}><ResearchCard idea={entry} /></li>)}</ul>
          <div className={cards.relatedActions}><Link href="/research" className="pill">all research</Link></div>
        </div>
        <SectionRise surface="powder-deep" />
      </section>
      <SiteFooter enquiryHeading="Tell us what you’re thinking" />
    </div>
  )
}
