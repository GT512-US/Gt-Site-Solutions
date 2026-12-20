import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { Portfolio } from '@/components/portfolio'
import { Services } from '@/components/services'
import { Testimonials } from '@/components/testimonials'
import { jsonLd, site } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    absolute: 'Commercial Cleaning & Site Services Austin | GT Site Solutions',
  },
  description:
    'Austin-area post-construction cleaning, commercial pressure washing, window cleaning and parking lot striping. Request a free project quote.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'GT Site Solutions | Commercial Cleaning & Site Services in Austin',
    description:
      'Post-construction cleaning, pressure washing, window cleaning and parking lot striping for Central Texas properties.',
    url: 'https://www.gtsitesolutions.com',
    siteName: 'GT Site Solutions',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630 }],
  },
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${site.url}/#website`,
          name: site.name,
          url: site.url,
          publisher: { '@id': `${site.url}/#business` },
        })}
      />
      <div className="lg:flex lg:min-h-screen lg:flex-col">
        <Hero />
        <StatsBar />
      </div>
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}


function StatsBar() {
  const stats = [
    { number: '500+', label: 'Projects completed' },
    { number: '3+', label: 'Years in business' },
    { number: '24hr', label: 'Quote response' },
    { number: '100%', label: 'Satisfaction rate' },
  ]

  return (
    <div className="grid grid-cols-2 gap-[1px] bg-blue-700 md:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-center bg-[#3b82f6] py-7 text-center"
        >
          <div className="font-display text-[44px] font-bold leading-none text-white md:text-[52px]">
            {stat.number}
          </div>
          <div className="font-sans mt-1.5 text-[13px] font-semibold text-white/80">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  )
}
