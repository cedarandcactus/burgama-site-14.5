import type { MetadataRoute } from 'next'
import { calculatorPath, calculators } from '@/lib/calculators'
import { ideas } from '@/lib/editorial'
import { getPublishedProjects } from '@/lib/projects'
import { services } from '@/lib/services'
import { absoluteUrl } from '@/lib/seo'
import pageDates from '@/lib/page-dates.json'

// Content dates come from scripts/generate-page-dates.mjs; pages without one are listed without lastModified.
const dates = pageDates as Record<string, string>
const lastModified = (path: string) => (dates[path] ? { lastModified: dates[path] } : {})

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['/', '/work', '/services', '/capabilities', '/studio', '/research', '/faq', '/ai-visibility-check', '/tiktok-shop'].map((path) => ({
    url: absoluteUrl(path),
    ...lastModified(path),
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : 0.8,
  }))

  const servicePages = services.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    ...lastModified(`/services/${service.slug}`),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const projectPages = getPublishedProjects().map((project) => ({
    url: absoluteUrl(`/work/${project.slug}`),
    ...lastModified(`/work/${project.slug}`),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const researchPages = ideas.map((idea) => ({
    url: absoluteUrl(`/research/${idea.slug}`),
    ...lastModified(`/research/${idea.slug}`),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const calculatorPages = calculators.map((calculator) => ({
    url: absoluteUrl(calculatorPath(calculator.slug)),
    ...lastModified(calculatorPath(calculator.slug)),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...staticPages, ...servicePages, ...projectPages, ...calculatorPages, ...researchPages]
}
