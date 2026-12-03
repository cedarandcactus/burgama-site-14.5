'use client'

import { useEffect, useId, useRef } from 'react'
import type { IdeaVisual } from '@/lib/editorial'
import { homeCurvePath } from '@/lib/home-curve'
import { gsap } from '@/lib/motion'
import styles from './research-index.module.css'

const subjects: Record<IdeaVisual, string> = {
  platforms: 'Digital work',
  email: 'Connection',
  audit: 'Perspective',
  reviews: 'Trust',
  sitemap: 'Direction',
  performance: 'Momentum',
}

export function EditorialArtwork({ visual }: { visual: IdeaVisual }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<SVGTextPathElement>(null)
  const curveId = `research-curve-${useId().replace(/:/g, '')}`

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(textRef.current, { attr: { startOffset: '62%' } }, {
        attr: { startOffset: '50%' },
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: frameRef.current, start: 'top 95%', once: true },
      })
    })
    return () => media.revert()
  }, [])

  return (
    <div ref={frameRef} className={styles.artwork} data-visual={visual} aria-hidden="true">
      <svg className={styles.artworkField} viewBox="0 0 1000 500" focusable="false">
        <defs><path id={curveId} d={homeCurvePath(1000, 130, 220)} /></defs>
        <text className="font-serif" textAnchor="middle">
          <textPath ref={textRef} href={`#${curveId}`} startOffset="50%">{subjects[visual]}</textPath>
        </text>
      </svg>
      <span className={`${styles.artworkSignature} font-serif`}>burgama</span>
    </div>
  )
}
