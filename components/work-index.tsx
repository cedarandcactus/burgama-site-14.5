'use client'

import { useId, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '@/lib/motion'
import Link from '@/components/transition-link'
import { CircularArrowIcon } from '@/components/circular-arrow-icon'
import { getWorkFilter, type Project } from '@/lib/projects'

type Entry = Pick<Project, 'id' | 'slug' | 'title' | 'disciplines' | 'categories' | 'parentSlug'> & { year?: string; media?: Project['heroMedia'][] }

function getCategories(project: Entry) {
  return [getWorkFilter(project) as string]
}

/* Split the chips into rows that hold the same number (or one fewer), so the centered block reads as balanced. */
function balancedRows<T>(items: T[], perRow: number) {
  const rows = Math.max(1, Math.ceil(items.length / perRow))
  const size = Math.ceil(items.length / rows)
  return Array.from({ length: rows }, (_, index) => items.slice(index * size, index * size + size)).filter(row => row.length)
}

export function WorkIndex({ projects }: { projects: Entry[] }) {
  const resultsId = useId()
  const [category, setCategory] = useState<string | null>(null)
  const browserRef = useRef<HTMLDivElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)
  const libraryRef = useRef<HTMLDivElement>(null)
  const previousHeight = useRef<number | null>(null)
  const entries = projects.map(project => ({ project, categories: getCategories(project) }))
  const categories = [...new Set(entries.flatMap(entry => entry.categories))].sort((a, b) => a === 'multi-channel' ? -1 : b === 'multi-channel' ? 1 : a.localeCompare(b, 'en'))
  const counts = new Map(categories.map(name => [name, entries.filter(entry => entry.categories.includes(name)).length]))
  const activeCategory = category && categories.includes(category) ? category : null
  const visible = entries.filter(entry => activeCategory === null || entry.categories.includes(activeCategory))
  const chips: { value: string | null; label: string; count: number }[] = [
    { value: null, label: 'all work', count: entries.length },
    ...categories.map(name => ({ value: name, label: name, count: counts.get(name) ?? 0 })),
  ]
  const chipRows = balancedRows(chips, 5)

  // Filter change: the list height eases to its new size and the rows fade back in.
  useLayoutEffect(() => {
    const results = resultsRef.current
    const library = libraryRef.current
    const fromHeight = previousHeight.current
    previousHeight.current = null
    if (!results || !library || fromHeight === null) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(results, { height: fromHeight }, {
        height: library.offsetHeight,
        duration: 0.42,
        ease: 'power2.inOut',
        clearProps: 'height',
        onComplete: () => ScrollTrigger.refresh(),
      })
      gsap.fromTo(library.children, { opacity: 0 }, {
        opacity: 1,
        duration: 0.32,
        stagger: { amount: 0.12 },
        ease: 'power2.out',
        clearProps: 'opacity',
      })
    })
    return () => media.revert()
  }, [activeCategory, projects])

  // Scroll motion borrowed from the FAQ ("Good questions, your questions"): each rounded item
  // rises and settles, its copy unmasks, and its round control pops in.
  useLayoutEffect(() => {
    const browser = browserRef.current
    if (!browser) return

    const media = gsap.matchMedia(browser)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      browser.querySelectorAll<HTMLElement>('[data-work-item]').forEach((item, index) => {
        const copy = item.querySelectorAll<HTMLElement>('[data-work-copy]')
        const pop = item.querySelector<HTMLElement>('[data-work-pop]')
        gsap.timeline({
          scrollTrigger: { trigger: item, start: 'top 96%', end: 'top 68%', scrub: 0.75 },
        }).fromTo(item, {
          y: 28 + Math.min(index % 6, 3) * 2,
          scale: 0.985,
          transformOrigin: '50% 50%',
        }, {
          y: 0,
          scale: 1,
          ease: 'power3.out',
        }).fromTo(copy, {
          yPercent: 85,
          clipPath: 'inset(0% 0% 100% 0%)',
        }, {
          yPercent: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power3.out',
        }, 0.08).fromTo(pop, {
          scale: 0.72,
          opacity: 0,
          rotate: -20,
        }, {
          scale: 1,
          opacity: 1,
          rotate: 0,
          ease: 'back.out(1.5)',
        }, 0.22)
      })
    })
    return () => media.revert()
  }, [activeCategory, projects])

  function selectCategory(nextCategory: string | null) {
    if (nextCategory === activeCategory) return
    previousHeight.current = resultsRef.current?.getBoundingClientRect().height ?? null
    setCategory(nextCategory)
  }

  return <div ref={browserRef} className="portfolio-browser">
    <div role="group" aria-label="Filter work by category" className="portfolio-filters">
      {chipRows.map((row, rowIndex) => <div key={rowIndex} className="portfolio-filter-row" data-work-item>
        {row.map(chip => <button key={chip.label} type="button" aria-pressed={activeCategory === chip.value} aria-controls={resultsId} className="portfolio-filter" onClick={() => selectCategory(chip.value)}>
          <span className="portfolio-filter-label" data-work-copy>{chip.label}</span>
          <span className="portfolio-filter-count" data-work-pop>{chip.count}<span className="sr-only"> projects</span></span>
        </button>)}
      </div>)}
    </div>
    <div id={resultsId} ref={resultsRef} className="portfolio-results" aria-live="polite">
      <div ref={libraryRef} className="portfolio-library">
        {visible.map(({ project, categories: projectCategories }) => <Link key={project.id} href={`/work/${project.slug}`} className="portfolio-library-entry" data-work-item>
          <div className="portfolio-library-copy" data-work-copy><h3 className="font-sans">{project.title}</h3>{project.year && <span>{project.year}</span>}</div>
          <div className="portfolio-library-meta">
            <div className="archive-categories" data-work-copy>{projectCategories.map(projectCategory => <span key={projectCategory}>{projectCategory}</span>)}</div>
            <span className="arrow-capsule" data-work-pop><CircularArrowIcon /></span>
          </div>
        </Link>)}
        {visible.length === 0 && <div className="portfolio-empty">
          <p>No projects to show yet.</p>
          {activeCategory !== null && <button type="button" className="portfolio-filter" onClick={() => selectCategory(null)}><span className="portfolio-filter-label">show all work</span></button>}
        </div>}
      </div>
    </div>
  </div>
}
