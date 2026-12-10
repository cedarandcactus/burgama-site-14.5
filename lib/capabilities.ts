// Content for /capabilities. Every discipline links to published case studies in
// lib/projects.ts. The gear list mirrors the client-facing Production Gear sheet
// (public/capabilities/burgama-production-gear.pdf); keep the two in step.

export type Discipline = {
  name: string
  body: string
  service?: string
  work: string[]
}

export const disciplines: Discipline[] = [
  {
    name: 'Brand identity',
    body: 'Positioning, logos, identity systems and brand guidelines, plus the everyday graphic design that keeps a brand consistent once it is out in the world.',
    service: 'brand-identity',
    work: ['wurqly', 'sidecar-spirits', 'harvest-dating'],
  },
  {
    name: 'Packaging design',
    body: 'Packaging architecture across a product range, production artwork, 3D mockups and print-ready files for your printer.',
    service: 'packaging-design',
    work: ['hiking-pony-packaging', 'go2bites-packaging'],
  },
  {
    name: 'Websites and online stores',
    body: 'Design and build on the platform that fits the business, from a five-page service site to a full online store.',
    service: 'website-design',
    work: ['cellinkey-website', 'hiking-pony-website', '10-pillar-productions'],
  },
  {
    name: 'Film and photography',
    body: 'Founder films, product and lifestyle photography, ad creative and social video. We plan, shoot and edit it ourselves.',
    work: ['wagner-founder-film', 'go2bites-photography', 'hiking-pony-photography'],
  },
  {
    name: 'Local SEO and AI search',
    body: 'Google Business Profile, site fixes, pages built for the searches that bring customers, and the structure AI answers need to cite you.',
    service: 'local-seo',
    work: ['reclaim-local-search', 'clement-local-search', 'matchday-local-seo'],
  },
  {
    name: 'Paid ads',
    body: 'Meta and Google campaigns, with the strategy, tracking and ad creative handled by the same team.',
    service: 'meta-ads',
    work: ['matchday-meta-ads', 'ollivate', 'cloon'],
  },
  {
    name: 'Email marketing',
    body: 'Klaviyo flows and campaigns, deliverability repair and HTML email design.',
    service: 'email-marketing',
    work: ['matchday-email', 'patent-earth-email'],
  },
  {
    name: 'Social media',
    body: 'Content calendars, content creation and community management, planned around what the business needs the feed to do.',
    service: 'social-media-management',
    work: ['matchday-social', 'hush-hush-tan-social'],
  },
]

export const platformGroups: { label: string; items: string[] }[] = [
  {
    label: 'Websites and stores',
    items: ['Shopify', 'Webflow', 'Wix', 'Squarespace', 'WordPress', 'BigCommerce', 'Custom builds on Next.js'],
  },
  {
    label: 'Marketing and measurement',
    items: ['Meta Ads', 'Google Ads', 'Klaviyo', 'Google Business Profile', 'Google Search Console', 'Google Analytics', 'Instagram', 'TikTok', 'LinkedIn'],
  },
]

export type GearItem = { name: string; note: string; image: string }

const gear = (name: string, note: string, image: string): GearItem => ({ name, note, image: `/capabilities/gear/${image}.webp` })

export const gearGroups: { label: string; items: GearItem[] }[] = [
  {
    label: 'Cameras',
    items: [
      gear('Sony FX6', 'Full-frame cinema camera', 'sony-fx6'),
      gear('Sony FX3', 'Compact full-frame cinema camera', 'sony-fx3'),
      gear('Sony a7S III', 'Low-light 4K specialist', 'sony-a7s-iii'),
      gear('Sony a7 IV', 'Hybrid body for photo and video', 'sony-a7-iv'),
      gear('Canon EOS R5', '45MP stills and 8K video', 'canon-eos-r5'),
      gear('Blackmagic Pocket 6K', '6K RAW cinema camera', 'blackmagic-pocket-6k'),
    ],
  },
  {
    label: 'Lenses and support',
    items: [
      gear('Sony 16-35mm GM II', 'Wide G Master zoom', 'sony-16-35mm-gm-ii'),
      gear('Sony 24-70mm GM II', 'Everyday G Master zoom', 'sony-24-70mm-gm-ii'),
      gear('Sony 70-200mm GM II', 'Telephoto G Master zoom', 'sony-70-200mm-gm-ii'),
      gear('DJI RS 4', 'Gimbal for smooth moving shots', 'dji-rs-4'),
      gear('Sirui SH25', 'Video tripod with fluid head', 'sirui-sh25'),
      gear('Atomos Ninja', '4K monitor and recorder', 'atomos-ninja'),
    ],
  },
  {
    label: 'Lighting and live',
    items: [
      gear('Godox TL120 Tubes', 'RGB LED tubes, 4-light kit', 'godox-tl120'),
      gear('ProMaster Ultrasoft', 'Soft bi-color panels, 2-light kit', 'promaster-ultrasoft'),
      gear('ProMaster Ultrasoft RGB', 'Full-color panels, 2-light kit', 'promaster-ultrasoft-rgb'),
      gear('Elation TVL2000 II', 'Flicker-free broadcast panel', 'elation-tvl2000-ii'),
      gear('Roland V-8HD', '8-input HD switcher for live events', 'roland-v-8hd'),
      gear('Roland VR-4HD', 'All-in-one streaming mixer', 'roland-vr-4hd'),
    ],
  },
  {
    label: 'Audio',
    items: [
      gear('Rode NTG-3', 'Broadcast shotgun mic', 'rode-ntg-3'),
      gear('Rode Wireless PRO', 'Dual-channel wireless lavs', 'rode-wireless-pro'),
      gear('Sennheiser EW 100 G4', 'Wireless lavalier system', 'sennheiser-ew-100-g4'),
      gear('Zoom F6', 'Multitrack field recorder', 'zoom-f6'),
      gear('Shure SM7B', 'Broadcast and podcast mic', 'shure-sm7b'),
      gear('Zoom PodTrak P8', '8-input podcast studio', 'zoom-podtrak-p8'),
    ],
  },
]

export const gearFilms = ['wagner-founder-film', 'hiking-pony-founder-film', 'go2bites-film-website', 'cold-cycle-founder-video']
