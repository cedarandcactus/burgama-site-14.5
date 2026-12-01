'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import { homeCurvePath } from '@/lib/home-curve'
import styles from './client-ticker.module.css'

/*
  Logo sizes are in footer units: 1 unit = the footer link size, clamp(22px, 2.4vw, 36px).
  Every logo gets the same area (7.5 square units), so wide wordmarks and square marks
  read at a similar weight. Area is adjusted by ink coverage (thin or airy marks get up to
  45% more, dense marks down to 20% less), Cold Cycle gets 30% more, and widths cap at
  8 units. Values come from each file's trimmed artwork.
*/
type ClientLogo = { file: string; name: string; size: [number, number]; format?: 'svg' | 'webp'; href?: string }

const logos: ClientLogo[] = [
  { file: 'harvest', name: 'Harvest', size: [5.26, 1.18], href: 'https://www.dateharvest.com/' },
  { file: 'wagner', name: 'Wagner Wealth Management', size: [2.2, 3.24], href: 'https://www.wagnerwealthtx.com/' },
  { file: 'avro', name: 'AVRO', size: [4.57, 1.39], href: 'https://avrolife.com/' },
  { file: 'cold-cycle', name: 'Cold Cycle Coffee', size: [8, 1.02], href: 'https://www.coldcyclecoffee.com/' },
  { file: 'sidecar', name: 'Sidecar Spirits', size: [4.65, 2.34], href: 'https://sidecarspiritsatx.com/' },
  { file: 'hush-hush-tan-stacked', name: 'Hush Hush Tan', size: [3.63, 3], href: 'https://hushhushtan.com/' },
  { file: 'go2bites', name: 'Go2Bites', size: [2.66, 2.66], href: 'https://go2bites.com/' },
  { file: 'reclaim', name: 'Reclaim Physical Therapy', size: [4.06, 1.63], href: 'https://www.reclaimphysicaltherapy.com/' },
  { file: 'cellinkey', name: 'Cellinkey', size: [5.38, 1.25], href: 'https://www.cellinkeyskincare.com/' },
  { file: 'wurqly-cobalt', format: 'svg', name: 'Wurqly', size: [3.54, 1.69], href: 'https://wurqly.com/' },
  { file: 'trianon', name: 'Trianon Coffee', size: [3.94, 2.76], href: 'https://www.trianoncoffee.com/' },
  { file: 'clement', name: 'Clement Senior Solutions', size: [6.37, 1.42], href: 'https://www.clementseniorsolutions.com/' },
  { file: 'matchday', name: 'MatchDay', size: [6.32, 1.18], href: 'https://www.playmatchday.com/' },
  { file: 'americas-contracting', name: 'Americas Contracting Solutions', size: [7.47, 1.37], href: 'https://www.americascontractingsolutions.com/' },
  { file: 'hiking-pony-wordmark', name: 'Hiking Pony Coffee Co.', size: [3.35, 3.02], href: 'https://hikingpony.com/' },
  { file: 'colorffles', name: 'Colorffles', size: [5.93, 1.2], href: 'https://www.colorffles.com/' },
  { file: 'patent-earth', name: 'Patent Earth', size: [5.83, 1.07], href: 'https://www.patentearth.com/' },
  { file: 'smoothsailing', name: 'Smoothsailing Sustainability', size: [6.48, 1.52], href: 'https://smoothsailingsustainability.com/' },
  { file: '10-pillar', name: '10 Pillar Productions', size: [2.01, 3.05], href: 'https://www.10pillarproductions.com/' },
  { file: 'bluebird', name: 'Bluebird Organizing', size: [6.71, 1.62], href: 'https://www.bluebirdorganizing.net/' },
  { file: 'cloon', name: 'Cloon', size: [2.45, 2.59], href: 'https://cloon.consulting/' },
  { file: 'livelihood', name: 'Livelihood', size: [7.28, 0.86], href: 'https://livelihood.eco/' },
]

function logoPath(width: number, height: number) {
  const clearance = width < 700 ? 62 : 84
  return homeCurvePath(width, height - clearance * 2, clearance, 136, true)
}

export function ClientTicker() {
  const sectionRef = useRef<HTMLElement>(null)
  const windowRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const windowElement = windowRef.current
    const group = groupRef.current
    if (!section || !windowElement || !group || !CSS.supports('offset-path', 'path("M 0 0 L 1 1")')) return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const nodes = [...group.children] as HTMLElement[]
    let animations: Animation[] = []
    let inView = false
    let focused = false
    let lastWidth = 0
    let lastHeight = 0
    let animationFrame = 0
    let previousProgress = 0
    let targetDrifts = nodes.map(() => 0)
    let renderedDrifts = nodes.map(() => 0)

    const updateScrollDrift = () => {
      if (reducedMotion.matches) return

      const bounds = section.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const sectionCenter = bounds.top + bounds.height / 2
      const scrollProgress = Math.max(-1, Math.min(1, (sectionCenter - viewportCenter) / window.innerHeight))
      const scrollDirection = Math.max(-1, Math.min(1, (scrollProgress - previousProgress) * 28))
      previousProgress = scrollProgress

      targetDrifts = nodes.map((_, index) => {
        const depth = 2.8 + (index % 5) * 0.65
        const directionalShift = -scrollProgress * depth
        const motionLift = scrollDirection * (0.85 + (index % 3) * 0.24)
        const gentleSway = Math.sin(scrollProgress * Math.PI * 1.35 + index * 1.6) * (1.2 + (index % 4) * 0.28)
        return directionalShift + motionLift + gentleSway
      })
    }

    const renderScrollDrift = () => {
      let isSettling = false

      nodes.forEach((node, index) => {
        const nextDrift = renderedDrifts[index] + (targetDrifts[index] - renderedDrifts[index]) * 0.16
        renderedDrifts[index] = nextDrift
        node.style.setProperty('--ticker-drift', `${nextDrift.toFixed(2)}px`)
        if (Math.abs(targetDrifts[index] - nextDrift) > 0.05) isSettling = true
      })

      animationFrame = isSettling ? requestAnimationFrame(renderScrollDrift) : 0
    }

    const scheduleScrollDrift = () => {
      updateScrollDrift()
      if (!animationFrame) animationFrame = requestAnimationFrame(renderScrollDrift)
    }

    const syncPlayback = () => {
      const paused = !inView || document.hidden || focused
      const sharedStart = Number(document.timeline.currentTime ?? 0) - Number(animations[0]?.currentTime ?? 0)
      for (const animation of animations) {
        if (paused) animation.pause()
        else {
          animation.play()
          animation.startTime = sharedStart
        }
      }
    }

    const rebuild = () => {
      const phase = animations[0]?.currentTime
      const previousDuration = Number(animations[0]?.effect?.getTiming().duration || 1)
      for (const animation of animations) animation.cancel()
      animations = []
      if (reducedMotion.matches) {
        nodes.forEach((node) => node.style.removeProperty('--ticker-drift'))
        delete section.dataset.animated
        return
      }

      section.dataset.animated = 'true'
      const width = windowElement.clientWidth
      const height = windowElement.clientHeight
      lastWidth = width
      lastHeight = height
      const path = logoPath(width, height)
      group.style.setProperty('--logo-path', `path('${path}')`)

      const measurement = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      measurement.setAttribute('d', path)
      const pathLength = measurement.getTotalLength()
      const spacing = width < 700 ? 200 : 300
      const speed = width < 700 ? 30 : 39
      const duration = Math.max(logos.length * spacing, pathLength + spacing) / speed * 1000
      const travelFraction = pathLength / speed * 1000 / duration
      const elapsedTime = typeof phase === 'number' ? phase / previousDuration * duration : 0
      const frames: Keyframe[] = Array.from({ length: 121 }, (_, index) => {
        const progress = index / 120
        const point = measurement.getPointAtLength(progress * pathLength)
        const edgeDistance = Math.min(point.x, width - point.x) - (width < 700 ? 28 : 36)
        const fade = Math.max(0, Math.min(1, edgeDistance / (width < 700 ? 48 : 88)))
        const clarity = fade * fade * (3 - 2 * fade)
        return {
          offset: progress * travelFraction,
          offsetDistance: `${progress * 100}%`,
          opacity: clarity,
        }
      })
      frames.push({ offset: 1, offsetDistance: '100%', opacity: 0 })

      animations = nodes.map((node, index) => {
        const phaseOffset = (0.12 + (logos.length - index) / logos.length) % 1
        const animation = node.animate(frames, {
          duration,
          delay: -phaseOffset * duration,
          iterations: Infinity,
          easing: 'linear',
        })
        animation.pause()
        animation.currentTime = elapsedTime
        return animation
      })
      syncPlayback()
    }

    const focus = () => { focused = true; syncPlayback() }
    const blur = () => { focused = false; syncPlayback() }
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      syncPlayback()
    })
    const resize = new ResizeObserver(() => {
      if (!reducedMotion.matches && (windowElement.clientWidth !== lastWidth || windowElement.clientHeight !== lastHeight)) rebuild()
    })

    rebuild()
    scheduleScrollDrift()
    intersection.observe(section)
    resize.observe(windowElement)
    reducedMotion.addEventListener('change', rebuild)
    document.addEventListener('visibilitychange', syncPlayback)
    window.addEventListener('scroll', scheduleScrollDrift, { passive: true })
    window.addEventListener('resize', scheduleScrollDrift)
    section.addEventListener('focusin', focus)
    section.addEventListener('focusout', blur)

    return () => {
      animations.forEach((animation) => animation.cancel())
      cancelAnimationFrame(animationFrame)
      nodes.forEach((node) => node.style.removeProperty('--ticker-drift'))
      intersection.disconnect()
      resize.disconnect()
      reducedMotion.removeEventListener('change', rebuild)
      document.removeEventListener('visibilitychange', syncPlayback)
      window.removeEventListener('scroll', scheduleScrollDrift)
      window.removeEventListener('resize', scheduleScrollDrift)
      section.removeEventListener('focusin', focus)
      section.removeEventListener('focusout', blur)
      delete section.dataset.animated
    }
  }, [])

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Brands we have worked with" tabIndex={0} aria-describedby="client-motion-hint">
      <span id="client-motion-hint" className="sr-only">Keep keyboard focus here to pause the logo motion.</span>
      <div ref={windowRef} className={styles.window}>
        <ul ref={groupRef} className={styles.group}>
          {logos.map((logo) => (
            <li className={styles.logo} key={logo.file} style={{ '--logo-w': logo.size[0], '--logo-h': logo.size[1] } as CSSProperties}>
              {logo.href ? (
                <a className={styles.link} href={logo.href} target="_blank" rel="noopener noreferrer" aria-label={`${logo.name} website (opens in a new tab)`}>
                  <span className={styles.artwork} aria-hidden="true" style={{ maskImage: `url('/client-logos/${logo.file}.${logo.format ?? 'webp'}')` }} />
                </a>
              ) : (
                <span
                  className={styles.artwork}
                  role="img"
                  aria-label={logo.name}
                  style={{ maskImage: `url('/client-logos/${logo.file}.${logo.format ?? 'webp'}')` }}
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
