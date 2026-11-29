import type { Metadata } from 'next';
import HomeContent from '@/components/HomeContent';
import { BOOKING_URL } from '@/lib/booking';
import { BUSINESS, SITE_URL } from '@/lib/site';
import { faqs } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: 'Crawford Notch Campground | Camping, Cabins & Yurts in the White Mountains, NH' },
  description:
    "Family-owned campground on the Saco River in Crawford Notch, NH. Wooded tent and RV sites, log cabins and yurts, a general store, and miles of White Mountains hiking nearby.",
  alternates: { canonical: '/' },
};

const amenity = (name: string) => ({ '@type': 'LocationFeatureSpecification', name, value: true });

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Campground',
      '@id': `${SITE_URL}/#campground`,
      name: BUSINESS.name,
      alternateName: 'Crawford Notch Campground',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/image.jpg`,
      logo: `${SITE_URL}/icon.svg`,
      description:
        'Family-owned and operated campground on the Saco River in the heart of the White Mountains of New Hampshire, with wooded tent and RV sites, log cabins, yurts and an on-site general store.',
      telephone: BUSINESS.telephone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.streetAddress,
        addressLocality: BUSINESS.addressLocality,
        addressRegion: BUSINESS.addressRegion,
        postalCode: BUSINESS.postalCode,
        addressCountry: 'US',
      },
      geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.latitude, longitude: BUSINESS.longitude },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.name + ', ' + BUSINESS.streetAddress + ", Hart's Location, NH")}`,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '08:00',
          closes: '20:00',
        },
      ],
      checkinTime: '13:00',
      checkoutTime: '11:00',
      petsAllowed: true,
      priceRange: '$$',
      currenciesAccepted: 'USD',
      amenityFeature: [
        'Tent sites',
        'RV sites with water and electric hookups',
        'Pull-through RV sites',
        'Log cabins',
        'Yurts',
        'Bathhouse with hot showers',
        'General store',
        'Firewood for sale',
        'Potable water',
        'Fire rings and picnic tables',
        'Saco River access',
        'Pet friendly',
      ].map(amenity),
      sameAs: BUSINESS.sameAs,
      foundingDate: '1962',
      containedInPlace: { '@type': 'Place', name: 'Crawford Notch, White Mountains, New Hampshire' },
      potentialAction: {
        '@type': 'ReserveAction',
        target: { '@type': 'EntryPoint', urlTemplate: BOOKING_URL, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
        result: { '@type': 'LodgingReservation', name: 'Campsite, cabin or yurt reservation' },
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@type': 'Store',
      '@id': `${SITE_URL}/#store`,
      name: 'Crawford Notch General Store',
      url: `${SITE_URL}/`,
      telephone: BUSINESS.telephone,
      description: 'General store at Crawford Notch Campground with camping supplies, snacks, essentials and firewood.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.streetAddress,
        addressLocality: BUSINESS.addressLocality,
        addressRegion: BUSINESS.addressRegion,
        postalCode: BUSINESS.postalCode,
        addressCountry: 'US',
      },
      geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.latitude, longitude: BUSINESS.longitude },
      containedInPlace: { '@id': `${SITE_URL}/#campground` },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Crawford Notch Campground',
      publisher: { '@id': `${SITE_URL}/#campground` },
      inLanguage: 'en-US',
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeContent />
    </>
  );
}
