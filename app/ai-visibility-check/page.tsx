import type { Metadata } from 'next'
import { checkFaq, checkPath, bookingUrl, googleRating, reportContents, results, steps, turnaround } from '@/lib/ai-visibility'
import { JsonLd, absoluteUrl, breadcrumbJsonLd, defaultSocialImage, siteUrl } from '@/lib/seo'
import { CheckForm } from './check-form'
import { LandingFooter, LandingMark } from './landing-footer'
import styles from './page.module.css'
import { FaqAccordion } from '@/app/faq/faq-accordion'
import faqStyles from '@/app/faq/faq.module.css'

const title = 'Free AI Visibility Check: Does ChatGPT Recommend Your Business? | Burgama'
const description = `See whether ChatGPT and Google recommend your business, who they suggest instead, and three fixes. Free, in ${turnaround}. From Burgama, an Austin marketing studio.`

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: checkPath },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: { title, description, url: checkPath, type: 'website', images: [defaultSocialImage] },
  twitter: { card: 'summary_large_image', title, description, images: [defaultSocialImage] },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${absoluteUrl(checkPath)}#faq`,
  mainEntity: checkFaq.map(entry => ({
    '@type': 'Question',
    name: entry.question,
    acceptedAnswer: { '@type': 'Answer', text: entry.answer },
  })),
}

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${absoluteUrl(checkPath)}#service`,
  name: 'Free AI visibility check',
  serviceType: 'AI search optimization audit',
  description: `A free report on whether ChatGPT and Google recommend your business, which competitors they suggest instead, and three prioritized fixes. Delivered by email within ${turnaround}.`,
  provider: { '@id': `${siteUrl}/#organization` },
  areaServed: { '@type': 'Country', name: 'United States' },
  url: absoluteUrl(checkPath),
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function AiVisibilityCheckPage() {
  return (
    <div className={`studio-page ${styles.page} font-sans`} data-nav-surface="frost" data-landing-page="">
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Free AI visibility check', path: checkPath }])} />

      <LandingMark />
      <section className={styles.hero} aria-labelledby="check-title">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Free AI visibility check</p>
          <h1 id="check-title" className="font-serif">Does ChatGPT recommend your business?</h1>
          <p className={styles.lede}>
            <span className={styles.ledeLong}>We ask ChatGPT and Google what your customers ask, then send you who they recommend, what they say about you, and three fixes. Free, in {turnaround}.</span>
            <span className={styles.ledeShort}>See who AI recommends instead of you, plus three fixes. Free, in {turnaround}.</span>
          </p>
          <div className={styles.proof}>
            <p className={styles.rating}>
              <span className={styles.stars} aria-hidden="true">★★★★★</span>
              <span><b>{googleRating.score}</b> from {googleRating.count} Google reviews</span>
            </p>
            <ul className={styles.proofResults} aria-label="Recent client results">
              {results.map(result => (
                <li key={result.client}><b>{result.figure}</b> {result.label}<span>{result.client}</span></li>
              ))}
            </ul>
          </div>
          <p className={styles.talkNow}>
            Rather talk now? <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book a free 30-minute call</a>
          </p>
        </div>

        <CheckForm />

        <figure className={styles.sample} aria-labelledby="sample-caption">
          <div className={styles.sampleSheet} aria-hidden="true">
            <div className={styles.sampleHead}>
              <span>Your report looks like this</span>
              <span>Sample: Austin dental practice</span>
            </div>
            <p className={styles.sampleVerdict}>ChatGPT recommends three other dentists in Austin before you, and describes you as “general dentistry only.”</p>
            <table className={styles.sampleTable}>
              <thead><tr><th>Question we asked</th><th>ChatGPT</th><th>Google</th></tr></thead>
              <tbody>
                <tr><td>Best dentist in Austin</td><td>Not mentioned</td><td>Map pack #6</td></tr>
                <tr><td>Emergency dentist near me</td><td>Not mentioned</td><td>Map pack #3</td></tr>
                <tr><td>Best reviewed dentist in Austin</td><td>#4 of 5</td><td>n/a</td></tr>
                <tr><td>Profile claimed in ChatGPT</td><td>No</td><td>n/a</td></tr>
              </tbody>
            </table>
            <p className={styles.sampleLabel}>Recommended instead</p>
            <ul className={styles.sampleBlur}>
              <li>Lakeline Family Dental: 4 of 5 answers, 412 reviews</li>
              <li>South Congress Smiles: 3 of 5 answers, 268 reviews</li>
            </ul>
            <p className={styles.sampleLabel}>Three fixes, in order</p>
            <ol className={styles.sampleFixes}>
              <li><b>Add a page for each service</b> <span className={styles.sampleBlurInline}>Implants, Invisalign and emergency visits each need a page that names Austin.</span></li>
              <li><b>Complete your Google profile</b> <span className={styles.sampleBlurInline}>Add services, 10 recent photos and a weekly post.</span></li>
              <li><b>Close the review gap</b> <span className={styles.sampleBlurInline}>Ask every patient with a direct review link.</span></li>
            </ol>
          </div>
          <figcaption id="sample-caption" className={styles.sampleCaption}>A sample report for a made-up business, with some details blurred. Yours covers your business and your city.</figcaption>
        </figure>
      </section>

      <section className={styles.band} aria-labelledby="report-title">
        <h2 id="report-title" className="font-serif">What’s in your report</h2>
        <ol className={styles.cards}>
          {reportContents.map(([heading, body]) => (
            <li key={heading}><h3>{heading}</h3><p>{body}</p></li>
          ))}
        </ol>
      </section>

      <section className={styles.band} aria-labelledby="steps-title">
        <h2 id="steps-title" className="font-serif">How it works</h2>
        <ol className={styles.steps}>
          {steps.map(([heading, body], index) => (
            <li key={heading}><span className={styles.stepNumber} aria-hidden="true">{index + 1}</span><div><h3>{heading}</h3><p>{body}</p></div></li>
          ))}
        </ol>
      </section>

      <section className={styles.band} aria-labelledby="results-title">
        <h2 id="results-title" className="font-serif">Recent results</h2>
        <ul className={styles.results}>
          {results.map(result => (
            <li key={result.label}>
              <p className={styles.client}><a href={result.href}>{result.client}</a></p>
              <p className={styles.figure}>{result.figure}</p>
              <p className={styles.figureLabel}>{result.label}</p>
              <p className={styles.figureDetail}>{result.detail}</p>
            </li>
          ))}
        </ul>
        <p className={styles.note}>Search figures are from Google Search Console and site analytics; ad figures are from Meta Ads Manager. Rankings and impressions are not revenue.</p>
      </section>

      <section className={`${styles.band} ${styles.questions}`} aria-labelledby="faq-title">
        <h2 id="faq-title" className="font-serif">Questions</h2>
        <div className={`${faqStyles.accordion} ${styles.faq}`}>
          {checkFaq.map(entry => (
            <FaqAccordion key={entry.id} id={entry.id} question={entry.question}>
              <p>{entry.answer}</p>
            </FaqAccordion>
          ))}
        </div>
      </section>

      <section className={`${styles.band} ${styles.closing}`} aria-labelledby="closing-title">
        <h2 id="closing-title" className="font-serif">Find out where you stand.</h2>
        <p>It takes about 20 seconds. If you want help with the fixes afterward, our <a href="/faq#service-local-search-starter">Local Search Starter</a> is a one-time $750 setup, delivered in 30 days.</p>
        <a href="#check" className={`pill ${styles.closingCta}`}>Get my free check</a>
        <p className={styles.talkNow}>Or <a href={bookingUrl} target="_blank" rel="noopener noreferrer">book a free 30-minute call</a> and we’ll run it with you.</p>
      </section>

      <LandingFooter />
    </div>
  )
}
