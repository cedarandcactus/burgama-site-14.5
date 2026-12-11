// Content for /capabilities. Every discipline links to published case studies in
// lib/projects.ts. The gear list mirrors the client-facing Production Gear sheet
// (public/capabilities/burgama-production-gear.pdf); keep the two in step.

export type Discipline = {
  name: string
  body: string
  service?: string
  work: string[]
  /** Concept work with no case study page: shown as a thumbnail without a link. */
  concepts?: { title: string; image: string; alt: string; width: number; height: number }[]
}

export const disciplines: Discipline[] = [
  {
    name: 'Brand identity',
    body: 'Positioning, logos, identity systems and brand guidelines that hold up across packaging, web and social.',
    service: 'brand-identity',
    work: ['wurqly', 'sidecar-spirits', 'harvest-dating'],
  },
  {
    name: 'Graphic design and ad creative',
    body: 'Flyers, social posts, static and video ads, email graphics and print pieces, designed in your brand and sized for where they will run.',
    work: ['patent-earth', 'ollivate', 'hush-hush-tan-seasonal'],
  },
  {
    name: 'Packaging design',
    body: 'Packaging architecture across a product range, production artwork, 3D mockups and print-ready files for your printer.',
    service: 'packaging-design',
    work: ['hiking-pony-packaging', 'go2bites-packaging'],
    concepts: [
      { title: 'Skincare bottle concept', image: '/capabilities/concepts/skincare-bottle.webp', alt: 'Concept packaging: an amber pump bottle with a gold M monogram standing on desert rocks under a blue sky.', width: 547, height: 365 },
      { title: 'Soap bar concept', image: '/capabilities/concepts/soap-bars.webp', alt: 'Concept packaging: three soap bars stamped with a W monogram on a yellow background.', width: 527, height: 352 },
    ],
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
    body: 'Google Business Profiles set up, cleaned up and kept accurate, plus site fixes, pages for the searches that bring customers, and the structure AI answers need to cite you.',
    service: 'local-seo',
    work: ['clement-local-search', 'hush-hush-tan-local-search', 'reclaim-local-search'],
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

export type Graphic = { file: string; width: number; height: number; label: string; alt: string; project: string }

// Flyers, posts and ads already shown on published case studies.
export const graphics: Graphic[] = [
  { file: 'hush-hush-tan-seasonal/studio-flyer', width: 1080, height: 1296, label: 'In-studio flyer, Hush Hush Tan', alt: 'Halloween flyer for Hush Hush Tan: let us get tan, witches, 20% off all packages.', project: 'hush-hush-tan-seasonal' },
  { file: 'patent-earth/ad-athlete', width: 1080, height: 1350, label: 'Gift guide ad, Patent Earth', alt: 'Patent Earth ad: For the athlete in your life, with sports patent prints.', project: 'patent-earth' },
  { file: 'ollivate/ad-square-duolingo', width: 1080, height: 1080, label: 'Paid social ad, Ollivate', alt: 'Ollivate ad: Play, learn, earn, with screens from the learning app.', project: 'ollivate' },
  { file: 'matchday-meta-ads/static-three-reasons', width: 400, height: 500, label: 'Static ad, MatchDay', alt: 'MatchDay ad listing three reasons players book MatchDay.', project: 'matchday-meta-ads' },
  { file: 'wurqly/social-post-portrait', width: 1080, height: 1350, label: 'Social post, Wurqly', alt: 'Wurqly social post with the wordmark on a cobalt line pattern.', project: 'wurqly' },
  { file: 'ollivate/ad-vertical-ce-photo', width: 1080, height: 1920, label: 'Story ad, Ollivate', alt: 'Ollivate vertical ad: Earn AANA-approved CE credits for free.', project: 'ollivate' },
  { file: 'patent-earth/ad-dad', width: 1080, height: 1350, label: 'Gift guide ad, Patent Earth', alt: 'Patent Earth ad: For the dad who has everything.', project: 'patent-earth' },
  { file: 'matchday-meta-ads/static-testimonial', width: 400, height: 500, label: 'Testimonial ad, MatchDay', alt: 'MatchDay ad with a player quote over a pickup game photo.', project: 'matchday-meta-ads' },
  { file: 'patent-earth/ad-four-ways', width: 1080, height: 1350, label: 'Product ad, Patent Earth', alt: 'Patent Earth ad: Poster, canvas, framed, showing print formats.', project: 'patent-earth' },
  { file: 'wurqly/social-post-square', width: 1080, height: 1080, label: 'Social post, Wurqly', alt: 'Wurqly square social post in black and cobalt.', project: 'wurqly' },
  { file: 'patent-earth/ad-numbers', width: 1080, height: 1350, label: 'Proof ad, Patent Earth', alt: 'Patent Earth ad: 60,000 plus prints sold.', project: 'patent-earth' },
  { file: 'matchday-meta-ads/static-group-chat', width: 400, height: 500, label: 'Static ad, MatchDay', alt: 'MatchDay ad styled as a pickup group chat.', project: 'matchday-meta-ads' },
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
