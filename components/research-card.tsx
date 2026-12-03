import Link from '@/components/transition-link'
import { CircularArrowIcon } from '@/components/circular-arrow-icon'
import { getIdeaReadingTime, type IdeaPost } from '@/lib/editorial'
import styles from './research-index.module.css'

export function ResearchCard({ idea }: { idea: IdeaPost }) {
  return (
    <Link href={`/research/${idea.slug}`} className={styles.ideaLink} aria-label={idea.title}>
      <article className={styles.ideaEntry}>
        <p className="brand-category">{idea.categories[0]}</p>
        <h3 className="font-serif">{idea.title}</h3>
        <p className={styles.ideaDeck}>{idea.deck}</p>
        <p className={styles.readingTime}>{getIdeaReadingTime(idea)} min read</p>
        <span className={`${styles.toolAction} ${styles.articleAction}`}>
          read article
          <span className={`arrow-capsule ${styles.toolArrow}`} aria-hidden="true"><CircularArrowIcon /></span>
        </span>
      </article>
    </Link>
  )
}
