import { BOOKING_URL } from '@/lib/booking';
import { BUSINESS, SITE_URL } from '@/lib/site';

/** Structured-data building blocks shared by the subpages (the home page keeps its own full graph). */

export const CAMPGROUND_ID = `${SITE_URL}/#campground`;
export const STORE_ID = `${SITE_URL}/#store`;

export const postalAddress = {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.addressLocality,
    addressRegion: BUSINESS.addressRegion,
    postalCode: BUSINESS.postalCode,
    addressCountry: 'US',
};

export const geo = { '@type': 'GeoCoordinates', latitude: BUSINESS.latitude, longitude: BUSINESS.longitude };

/** Office / check-in hours (8 AM to 8 PM), as listed on the policies and reservations pages. */
export const officeHours = [
    {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '20:00',
    },
];

/** BreadcrumbList from Home down to the current page. Paths end in "/" to match `trailingSlash: true`. */
export function breadcrumb(trail: { name: string; path: string }[]) {
    const items = [{ name: 'Home', path: '/' }, ...trail];
    return {
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: `${SITE_URL}${item.path}`,
        })),
    };
}

/**
 * Bookable stay types, matching the site counts on the campground map. Nightly
 * prices aren't published on the site (they vary by date and are quoted live on
 * Campspot), so each Offer points at the booking page instead of carrying a price.
 */
export const stayOffers: { name: string; description: string }[] = [
    { name: 'Tent site', description: 'Wooded or riverside tent site with picnic table and fire ring with grill; up to 6 people.' },
    { name: 'Tent / pop-up site', description: 'Site for a tent or pop-up camper with picnic table and fire ring with grill.' },
    { name: 'RV site with water and electric', description: 'RV site with water and electric hookups; trailers to about 20 ft, motorhomes to about 24 ft.' },
    { name: 'RV site with electric', description: 'RV site with electric hookup; trailers to about 20 ft, motorhomes to about 24 ft.' },
    { name: 'Group tent site', description: 'Large site with room for 3 to 4 large tents and several small ones.' },
    { name: 'Rustic log cabin', description: 'One- or two-room log cabin with double and bunk beds, fire ring and charcoal grill; no running water, bathhouse nearby.' },
    { name: 'Yurt', description: 'Yurt with a double bed and bunk beds, fire ring and charcoal grill; no electricity or running water, bathhouse nearby.' },
];

const offer = (o: { name: string; description: string }) => ({
    '@type': 'Offer',
    name: o.name,
    description: o.description,
    url: BOOKING_URL,
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    seller: { '@id': CAMPGROUND_ID },
    itemOffered: { '@type': 'Accommodation', name: o.name, description: o.description },
});

/** Campground node (same @id as the home page's) carrying the bookable stay types. */
export function campgroundWithOffers(pageUrl: string, names?: string[]) {
    const list = names ? stayOffers.filter((o) => names.includes(o.name)) : stayOffers;
    return {
        '@type': 'Campground',
        '@id': CAMPGROUND_ID,
        name: BUSINESS.name,
        url: `${SITE_URL}/`,
        mainEntityOfPage: pageUrl,
        image: `${SITE_URL}/image.jpg`,
        telephone: BUSINESS.telephone,
        address: postalAddress,
        geo,
        priceRange: '$$',
        currenciesAccepted: 'USD',
        paymentAccepted: 'Cash, Credit Card',
        checkinTime: '13:00',
        checkoutTime: '11:00',
        petsAllowed: true,
        // Real Google rating (same number shown on the homepage), checked 2026-12-13.
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.4',
            reviewCount: '801',
            bestRating: '5',
            worstRating: '1',
        },
        makesOffer: list.map(offer),
        potentialAction: {
            '@type': 'ReserveAction',
            target: { '@type': 'EntryPoint', urlTemplate: BOOKING_URL },
        },
    };
}

/** Wrap one or more nodes in a JSON-LD graph. */
export function graph(...nodes: object[]) {
    return { '@context': 'https://schema.org', '@graph': nodes };
}
