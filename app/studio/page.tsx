import type { Metadata } from 'next'
import Image from 'next/image'
import { ModularButton } from '@/components/modular-button'
import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { SectionRise } from '@/components/home/section-rise'
import styles from './studio.module.css'

export const metadata: Metadata = {
  title: { absolute: 'About Burgama — Independent Creative & Marketing Studio' },
  description: 'Meet founder Deniz Sipahi and the Burgama team, and how we bring strategy, design, digital, content, and growth together from the first conversation through launch.',
  alternates: { canonical: '/studio' },
  openGraph: { title: 'About Burgama — Independent Creative & Marketing Studio', description: 'Meet founder Deniz Sipahi and the Burgama team, and how we bring strategy, design, digital, content, and growth together from the first conversation through launch.', url: '/studio', type: 'website' },
}

/* Founder story. First person, from Deniz. Philosophy first, then the background
   that backs it up. Facts as he gave them (Jan 2027). */
const FOUNDER_STORY = [
  {
    title: 'The problem we solve',
    body: [
      'I freelanced for years and kept seeing the same thing. A freelancer can usually do one or two things well. Your customers see all of it: your brand, your website, your content, your ads and how you show up in search. When those are made by different people, gaps show, and every gap costs you trust before a customer ever reaches out.',
      'So in February 2025 we started the agency, then called Cedar & Cactus, and built a team of former freelancers, each strong in a different discipline. You get one team and one plan, with the work done in-house by the people you talk to.',
    ],
  },
  {
    title: 'Where our creative standard comes from',
    body: [
      'I started in marketing at 18, putting on concerts in Houston, managing tours and helping run a small independent label through college. We worked with artists like Selin and Hotel Ugly, and did it all ourselves: branding, release plans, packaging, merch, ads and websites.',
      'That work put releases on the front page of Apple Music, in the iTunes top 50 albums and in MTV News. It taught us how to make a new name look worth someone’s attention, down to the pixel. Josiah, who leads our design, has worked with me since those projects.',
    ],
  },
  {
    title: 'How I run your account',
    body: [
      'I grew up in the Houston Dynamo Academy and played NCAA Division I soccer at Xavier and Wright State, then semi-pro. When my playing career ended at 21, I put the same hours into marketing. I also hold a business management degree from the University of Houston.',
      'I run the team the way a good captain runs a side. I set the direction, stay close to every account and make sure the people doing your work have what they need.',
    ],
  },
]

/* From our Google reviews. Quoted as written; do not edit the wording. */
const FOUNDER_QUOTES = [
  { body: 'Deniz and his team are fast, responsive and great to work with.', name: 'Micah Vinyard', role: 'Patent Earth' },
  { body: 'Deniz was always very close to our account, and he always made sure we received everything on time.', name: 'Miguel Avendaño', role: 'Chief Marketing Officer, MatchDay' },
]

const TEAM = [
  {
    name: 'Amanda',
    role: 'Marketing Coordinator',
    description: 'Amanda connects brand positioning with campaigns and digital growth. Her focus is on how a business presents itself, who it needs to reach, and how those choices carry through its marketing. She brings those pieces together into a clear path forward.',
    image: '/team/amanda.jpg',
    alt: 'Amanda, Brand and Growth at Burgama',
  },
  {
    name: 'Josiah',
    role: 'Design & Direction',
    description: 'Josiah translates strategy into visual systems and digital experiences. He shapes the design direction and carries it through the details, connecting how a brand looks with how it works. His role keeps the visual language coherent across the different parts of a project.',
    image: '/team/josiah.jpg',
    alt: 'Josiah, Design and Direction at Burgama',
  },
  {
    name: 'Ashar',
    role: 'Web & UX Support',
    description: 'Ashar supports our website work, from user experience and page design through the updates a site needs after launch. He looks at how people move through a site and where they get stuck, and helps keep each one clear, fast and easy to use.',
    image: '/team/ashar.jpg',
    alt: 'Ashar, Web and UX Support at Burgama',
  },
  {
    name: 'Mars',
    role: 'Creative Producer',
    description: 'Mars keeps our video and content productions moving, from the first planning call through the final edits. He gathers the story, references and details before a shoot, lines up the schedule and the people, and makes sure every filming day turns into the assets a client needs.',
    image: '/team/mars.jpg',
    alt: 'Mars Alvarado, Creative Producer at Burgama',
  },
]

export default function StudioPage() {
  return (
    <div className="studio-page">
      <PageHero variant="centered" wordmark="The people shaping your strategy are the ones bringing it to life." titleId="about-title" intro={['Burgama brings strategy, design, digital, and growth into one close-knit team. You work directly with the people shaping and making the work. They ask the hard questions, turn ambition into a clear direction, and stay accountable from the first conversation to the final detail.']} nextSurface="white" />

      <section className="studio-band" data-surface="white" aria-labelledby="founder-title">
        <div className={`studio-width ${styles.founder}`}>
          <Reveal variant="section" className={styles.founderAside}>
            <figure className={styles.portrait}>
              <Image
                src="/team/deniz.jpg"
                alt="Deniz Sipahi, founder of Burgama"
                width={3712}
                height={4608}
                sizes="(max-width: 899px) 60vw, 28vw"
              />
            </figure>
            <p className={styles.founderName}>
              <span>Deniz Sipahi</span>
              <span>Founder &amp; CMO</span>
            </p>
          </Reveal>

          <div className={styles.founderStory}>
            <Reveal variant="section">
              <h2 id="founder-title" className="font-serif">I built Burgama to be the marketing department a growing business can’t hire yet.</h2>
            </Reveal>
            {FOUNDER_STORY.map((chapter) => (
              <Reveal className={styles.chapter} key={chapter.title}>
                <h3>{chapter.title}</h3>
                {chapter.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>
            ))}
            <p className={styles.signature}>Deniz Sipahi, founder</p>
            <nav className={`studio-actions ${styles.founderActions}`} aria-label="Start a project">
              <ModularButton href="#start-a-project">start a project</ModularButton>
            </nav>

            <ul className={styles.founderQuotes} aria-label="What clients say about working with Deniz">
              {FOUNDER_QUOTES.map((quote) => (
                <li key={quote.name}>
                  <blockquote>
                    <p>“{quote.body}”</p>
                  </blockquote>
                  <p className={styles.quoteSource}>{quote.name}, {quote.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <SectionRise surface="blue-slate" />
      </section>

      <section className="studio-band" data-surface="blue-slate" aria-labelledby="team-title">
        <div className="studio-width">
        <Reveal variant="section" className={styles.sectionHeading}>
          <h2 id="team-title" className="font-serif">Different disciplines. A shared responsibility for the work.</h2>
        </Reveal>

        <ul className={styles.teamGrid}>
          {TEAM.map((person, index) => (
            <Reveal as="li" className={styles.person} delay={index * 90} key={person.name}>
              <figure className={styles.portrait}>
                <Image
                  src={person.image}
                  alt={person.alt}
                  width={3712}
                  height={4608}
                  sizes="(max-width: 699px) 100vw, 50vw"
                />
              </figure>
              <div className={styles.personHeading}>
                <h3 className="font-serif">{person.name}</h3>
                <p>{person.role}</p>
              </div>
              <p className={styles.personDescription}>{person.description}</p>
            </Reveal>
          ))}
        </ul>
        </div>
        <SectionRise surface="blue-mid" direction="left" />
      </section>

      <section className="studio-band" data-surface="blue-mid" aria-labelledby="small-title">
        <div className="studio-width">
        <Reveal variant="section" className={styles.smallSection}>
          <h2 id="small-title" className="font-serif">
            Fewer handoffs. More room to get the details right.
          </h2>
          <p>
            The same people who frame the problem carry the work through strategy, design, build, and growth. No account layer. No handoff to a separate delivery team.
          </p>
        </Reveal>
        <nav className={`studio-actions ${styles.smallActions}`} aria-label="Next steps">
          <ModularButton href="/work">see the work</ModularButton>
          <ModularButton href="/capabilities">what we do in-house</ModularButton>
          <ModularButton href="#start-a-project">start a project</ModularButton>
        </nav>
        </div>
        <SectionRise surface="powder-deep" />
      </section>

      <SiteFooter />
    </div>
  )
}
