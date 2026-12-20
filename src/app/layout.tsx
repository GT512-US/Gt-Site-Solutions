import { Navbar } from '@/components/navbar'
import { services } from '@/lib/services'
import { jsonLd, site } from '@/lib/site'
import { SanityLive } from '@/sanity/live'
import { revalidateSyncTags } from '@/sanity/revalidateSyncTags'
import '@/styles/tailwind.css'
import type { Metadata } from 'next'
import Script from 'next/script'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: '%s | GT Site Solutions',
    default: 'GT Site Solutions | Commercial Cleaning & Site Services in Austin, TX',
  },
}

// Sitewide business details for search engines
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${site.url}/#business`,
  name: site.name,
  description: 'Post-construction cleaning, commercial pressure washing, window cleaning and parking lot striping for contractors and property managers in the Austin area.',
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/before-after/CorprateOffice.jpeg`,
  telephone: site.phoneE164,
  email: site.email,
  areaServed: site.serviceAreas.map((name) => ({ '@type': 'City', name: `${name}, TX` })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '08:00',
      closes: '16:00',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Construction cleaning and site services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@id': `${site.url}/services/${s.slug}#service`, '@type': 'Service', name: s.name, url: `${site.url}/services/${s.slug}` },
    })),
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="GT Site Solutions Blog"
          href="/blog/feed.xml"
        />
      </head>
      <body className="overflow-x-hidden text-gray-950 antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(businessSchema)} />
        {/* Only collect analytics on the public GT Site Solutions domain. */}
        <Script id="gt-site-google-analytics" strategy="afterInteractive">
          {`
            (function () {
              var host = window.location.hostname;
              if (host !== 'www.gtsitesolutions.com' && host !== 'gtsitesolutions.com') return;
              if (window.location.pathname.startsWith('/studio')) return;
              var measurementId = 'G-YHP1NTFSB6';
              window.dataLayer = window.dataLayer || [];
              window.gtag = function () { window.dataLayer.push(arguments); };
              window.gtag('js', new Date());
              window.gtag('config', measurementId, {
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
              var tag = document.createElement('script');
              tag.async = true;
              tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
              document.head.appendChild(tag);

              // Only send fixed event names and non-personal event data.
              function track(name) {
                if (window.location.pathname.startsWith('/studio')) return;
                window.gtag('event', name, { send_to: measurementId });
              }
              document.addEventListener('click', function (event) {
                if (!(event.target instanceof Element)) return;
                var target = event.target.closest('a[href], button[data-analytics-quote]');
                if (!target) return;
                if (target.matches('button[data-analytics-quote]')) {
                  track('quote_button_click');
                  return;
                }
                var href = target.getAttribute('href') || '';
                if (/^tel:/i.test(href)) track('phone_click');
                else if (/^mailto:/i.test(href)) track('email_click');
                else {
                  var url;
                  try { url = new URL(href, window.location.href); } catch (_) { return; }
                  if (url.origin === window.location.origin && url.hash === '#contact' &&
                      /quote/i.test(target.textContent || '')) {
                    track('quote_button_click');
                  }
                }
              }, true);
              window.addEventListener('gt:quote-success', function () {
                track('generate_lead');
              });
            })();
          `}
        </Script>
        <Navbar />
        {children}
        <SanityLive revalidateSyncTags={revalidateSyncTags} />
      </body>
    </html>
  )
}
