import type { Metadata } from 'next'
import { ModularButton } from '@/components/modular-button'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import Link from '@/components/transition-link'
import { SectionRise } from '@/components/home/section-rise'
import { disciplines, gearFilms, gearGroups, graphics, platformGroups } from '@/lib/capabilities'
import { getProject, getPublishedProjects, type Project } from '@/lib/projects'
import { JsonLd, breadcrumbJsonLd, defaultSocialImage } from '@/lib/seo'
import styles from './capabilities.module.css'

const path = '/capabilities'
const title = 'Capabilities: What Burgama Does In-House | Austin Creative and Marketing Studio'
const description = 'What the Burgama team makes in-house: brand identity, packaging, websites, film, photography, SEO, ads, email and social. The platforms we work in and the production gear we bring to shoots.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: 'website', images: [defaultSocialImage] },
  twitter: { card: 'summary_large_image', title, description, images: [defaultSocialImage] },
}

const HERO_TITLE = 'What our team can make for you'
const HERO_INTRO = 'Brand, packaging, websites, film, photography, search, ads, email and social, made by one team in Austin. Everything on this page links to work we have shipped.'

const heroImages = {
  film: { src: '/capabilities/hero-film.webp', alt: 'A frame from the Wagner Wealth founder film, an advisor speaking in a library.', width: 1237, height: 696 },
  product: { src: '/capabilities/hero-product.webp', alt: 'A hand reaching for Go2Bites beside the Lemon Cashew Coconut pack, photographed on navy.', width: 1400, height: 1120 },
  packaging: { src: '/capabilities/hero-packaging.webp', alt: 'A hand picking one pack from the Go2Bites range on a dark background.', width: 2000, height: 1500 },
  skincare: { src: '/capabilities/hero-skincare.webp', alt: 'A CellinKey bottle photographed with directional light and stone.', width: 1400, height: 934 },
  merch: { src: '/capabilities/hero-merch.webp', alt: 'MatchDay merch laid out on grass: a cap, tees and crest socks.', width: 1400, height: 962 },
  pouches: { src: '/capabilities/hero-pouches.webp', alt: 'Three Hiking Pony collagen coffee pouches in a studio.', width: 1179, height: 706 },
} as const

type HeroImageKey = keyof typeof heroImages

function HeroImage({ name, eager = false }: { name: HeroImageKey; eager?: boolean }) {
  const image = heroImages[name]
  return <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

function HeroStrip() {
  const order: HeroImageKey[] = ['film', 'product', 'packaging', 'skincare', 'merch']
  return (
    <div className={styles.strip}>
      {order.map(name => <figure key={name}><HeroImage name={name} eager /></figure>)}
    </div>
  )
}

function HeroCollage() {
  return (
    <div className={styles.collage}>
      <figure data-slot="tall"><HeroImage name="product" eager /></figure>
      <figure data-slot="top"><HeroImage name="film" eager /></figure>
      <figure data-slot="bottom"><HeroImage name="merch" eager /></figure>
    </div>
  )
}

function Hero({ variant }: { variant: string }) {
  const actions = <><ModularButton href="/work">see the work</ModularButton><ModularButton href="#start-a-project">start a project</ModularButton></>

  if (variant === 'b') {
    return (
      <div className={styles.heroFull}>
        <PageHero variant="centered" wordmark={HERO_TITLE} titleId="capabilities-title" intro={[HERO_INTRO]} actions={actions} backgroundMedia surface="navy" nextSurface="white" panel={<img className={styles.heroFullImage} src={heroImages.packaging.src} alt="" width={heroImages.packaging.width} height={heroImages.packaging.height} decoding="async" />} />
      </div>
    )
  }

  if (variant === 'c') {
    return (
      <div className={styles.heroSplit}>
        <PageHero wordmark={HERO_TITLE} titleId="capabilities-title" intro={[HERO_INTRO]} actions={actions} nextSurface="white" panel={<HeroCollage />} />
      </div>
    )
  }

  return (
    <div className={styles.heroStrip}>
      <PageHero variant="centered" wordmark={HERO_TITLE} titleId="capabilities-title" intro={[HERO_INTRO]} actions={actions} nextSurface="white" mediaFullWidth panel={<HeroStrip />} />
    </div>
  )
}

function WorkThumb({ project }: { project: Project }) {
  const small = project.cardImage.replace(/\.webp$/, '-640.webp')
  const medium = project.cardImage.replace(/\.webp$/, '-960.webp')
  return (
    <Link className={styles.thumb} href={`/work/${project.slug}`}>
      <span className={styles.thumbImage}>
        <img src={small} srcSet={`${small} 640w, ${medium} 960w`} sizes="(max-width: 699px) 46vw, 240px" alt={project.cardAlt} width={1600} height={1100} loading="lazy" decoding="async" />
      </span>
      <span className={styles.thumbTitle}>{project.title}</span>
    </Link>
  )
}

export default async function CapabilitiesPage({ searchParams }: { searchParams: Promise<{ hero?: string }> }) {
  const { hero = 'a' } = await searchParams
  const published = new Set(getPublishedProjects().map(project => project.slug))
  const resolve = (slugs: string[]) => slugs.filter(slug => published.has(slug)).flatMap(slug => {
    const project = getProject(slug)
    return project ? [project] : []
  })
  const films = resolve(gearFilms)

  return (
    <div className="studio-page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Capabilities', path }])} />

      <Hero variant={hero} />

      <section className={`studio-band ${styles.band}`} data-surface="white" aria-labelledby="disciplines-title">
        <div className="studio-width">
          <Reveal variant="section" className={styles.heading}>
            <h2 id="disciplines-title" className="font-serif">Made in-house, start to finish</h2>
            <p>The people you talk to are the people doing the work. Each discipline below sits next to projects where we did exactly that.</p>
          </Reveal>
          <ul className={styles.disciplines}>
            {disciplines.map((discipline, index) => (
              <Reveal as="li" className={styles.discipline} delay={Math.min(index, 3) * 50} key={discipline.name}>
                <div className={styles.disciplineCopy}>
                  <h3 className="font-serif">{discipline.name}</h3>
                  <p>{discipline.body}</p>
                  {discipline.service && <Link className={styles.textLink} href={`/services/${discipline.service}`}>What is included and what it costs</Link>}
                </div>
                <div className={styles.thumbs} data-count={resolve(discipline.work).length}>
                  {resolve(discipline.work).map(project => <WorkThumb project={project} key={project.slug} />)}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <SectionRise surface="blue-slate" direction="left" />
      </section>

      <section id="graphic-design" className={`studio-band ${styles.band}`} data-surface="blue-slate" aria-labelledby="graphics-title">
        <div className="studio-width">
          <Reveal variant="section" className={styles.heading}>
            <h2 id="graphics-title" className="font-serif">Flyers, posts and ads</h2>
            <p>The everyday design that keeps a brand showing up. Every piece here was designed by our team and ran for a client.</p>
          </Reveal>
          <ul className={styles.graphics}>
            {graphics.filter(item => published.has(item.project)).map(item => (
              <li key={item.file}>
                <Link className={styles.graphic} href={`/work/${item.project}`}>
                  <span className={styles.graphicImage} style={{ aspectRatio: `${item.width} / ${item.height}` }}>
                    <img src={`/work/${item.file}-640.webp`} srcSet={`/work/${item.file}-640.webp 640w, /work/${item.file}-960.webp 960w`} sizes="(max-width: 699px) 46vw, (max-width: 1099px) 30vw, 300px" alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
                  </span>
                  <span className={styles.thumbTitle}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <SectionRise surface="navy" />
      </section>

      <section className={`studio-band ${styles.band}`} data-surface="navy" aria-labelledby="platforms-title">
        <div className="studio-width">
          <Reveal variant="section" className={styles.heading}>
            <h2 id="platforms-title" className="font-serif">Platforms we work in</h2>
            <p>Already on one of these? We work in the platform you have, and we will tell you plainly if a move is worth it.</p>
          </Reveal>
          <dl className={styles.platforms}>
            {platformGroups.map((group, index) => (
              <Reveal className={styles.platformGroup} delay={index * 80} key={group.label}>
                <dt>{group.label}</dt>
                <dd>
                  <ul>
                    {group.items.map(item => <li className="font-serif" key={item}>{item}</li>)}
                  </ul>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <SectionRise surface="white" direction="left" />
      </section>

      <section id="production-gear" className={`studio-band ${styles.band}`} data-surface="white" aria-labelledby="gear-title">
        <div className="studio-width">
          <Reveal variant="section" className={styles.heading}>
            <h2 id="gear-title" className="font-serif">Ready for any shoot, from one interview to a full production</h2>
            <p>We plan, film and edit in-house. Here is the kind of gear we bring to client shoots, selected per project so every job gets the right cameras, sound and light.</p>
          </Reveal>
          <div className={styles.gear}>
            {gearGroups.map(group => (
              <section className={styles.gearGroup} key={group.label} aria-label={group.label}>
                <h3 className="font-serif">{group.label}</h3>
                <ul>
                  {group.items.map((item, index) => (
                    <Reveal as="li" className={styles.gearItem} delay={index * 40} key={item.name}>
                      <span className={styles.gearImage}><img src={item.image} alt="" width={300} height={300} loading="lazy" decoding="async" /></span>
                      <span className={styles.gearName}>{item.name}</span>
                      <span className={styles.gearNote}>{item.note}</span>
                    </Reveal>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className={styles.gearFoot}>
            <p>Kits are built per shoot from our gear and our Austin production partners. Need something specific? Ask and we will source it.</p>
            <nav className="studio-actions" aria-label="Production gear">
              <a className="pill modular-button" href="/capabilities/burgama-production-gear.pdf" download>download the gear list</a>
            </nav>
          </div>
          {films.length > 0 && (
            <div className={styles.films}>
              <h3 className="font-serif">See it on screen</h3>
              <div className={styles.thumbs} data-count={films.length} data-wide="true">
                {films.map(project => <WorkThumb project={project} key={project.slug} />)}
              </div>
            </div>
          )}
        </div>
        <SectionRise surface="blue-mid" />
      </section>

      <section className={`studio-band ${styles.band}`} data-surface="blue-mid" aria-labelledby="closing-title">
        <div className="studio-width">
          <Reveal variant="section" className={styles.heading}>
            <h2 id="closing-title" className="font-serif">Not sure if we can take it on?</h2>
            <p>Ask. If it is in our wheelhouse we will show you similar work, and if it is not we will say so and point you to someone good.</p>
          </Reveal>
          <nav className={`studio-actions ${styles.actions}`} aria-label="Next steps">
            <ModularButton href="#start-a-project">start a project</ModularButton>
            <ModularButton href="/services">services and pricing</ModularButton>
          </nav>
        </div>
        <SectionRise surface="powder-deep" />
      </section>

      <SiteFooter />
    </div>
  )
}
