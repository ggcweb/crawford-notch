import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BOOKING_URL } from '@/lib/booking';
import { SITE_URL } from '@/lib/site';
import { breadcrumb, campgroundWithOffers, graph } from '@/lib/schema';

const PATH = '/rates/';

export const metadata: Metadata = {
    alternates: { canonical: PATH },
    title: "Campsite, Cabin & Yurt Rates and Booking",
    description: "Site types, what's included and booking terms at Crawford Notch Campground in NH's White Mountains: tent, pop-up and RV sites, log cabins and yurts. Live nightly rates on Campspot.",
};

/** Stay types and details, from the campground map's per-site data (src/data/campgroundSites.ts). */
const stays: { type: string; fits: string; includes: string; power: string }[] = [
    { type: 'Prime & riverfront tent sites', fits: 'Up to 6 people; 1 large or 2 medium tents on most', includes: 'Picnic table, fire ring with grill; river and central locations', power: 'No hookups' },
    { type: 'Standard tent sites', fits: 'Up to 6 people; room for 2 tents on most', includes: 'Picnic table, fire ring with grill; some with water nearby', power: 'No hookups' },
    { type: 'Tent / pop-up sites', fits: 'Up to 6 people; tent or pop-up camper', includes: 'Picnic table, fire ring with grill', power: 'No hookups' },
    { type: 'Group site', fits: 'Room for 3–4 large and several small tents', includes: 'Picnic table, fire ring with grill', power: 'No hookups' },
    { type: 'RV sites, water & electric', fits: 'Trailers to about 20 ft, motorhomes to about 24 ft', includes: 'Picnic table, fire ring with grill', power: 'Water and electric' },
    { type: 'RV sites, electric', fits: 'Trailers to about 20 ft, motorhomes to about 24 ft', includes: 'Picnic table, fire ring with grill', power: 'Electric' },
    { type: 'One-room log cabins', fits: '1 double bed and 1 set of bunk beds; one pet-friendly cabin', includes: 'Fire ring, picnic table, charcoal grill; bring linens', power: 'Electric in select cabins; no running water' },
    { type: 'Two-room log cabins', fits: '1–2 double beds and 1–2 sets of bunk beds', includes: 'Fire ring, picnic table, charcoal grill; bring linens', power: 'Electric in select cabins; no running water' },
    { type: 'Yurts', fits: '1 double bed and 1 set of bunk beds', includes: 'Fire ring, picnic table, charcoal grill; bring linens', power: 'No electricity or running water' },
];

const terms: [string, string][] = [
    ['Payment', 'Full payment is due at the time of booking.'],
    ['Payment methods', 'Cash and major credit cards. No personal checks.'],
    ['Cancellation', '50% refund if you cancel more than 30 days before arrival; no refund within 30 days.'],
    ['Guests per site', 'Maximum 6 people per campsite (varies for cabins). Every guest registers at check-in.'],
    ['Second vehicle', 'Some sites have room for a second car on site or in remote parking, for an additional fee.'],
    ['Pets', 'Leashed pets welcome at most sites, plus one pet-friendly cabin.'],
    ['Firewood', 'Local firewood only, sold at the general store. Please don’t bring wood from home.'],
    ['Check-in / out', 'Sites 1:00 PM, cabins 3:00 PM, check-out 11:00 AM. Office hours 8 AM – 8 PM.'],
];

const jsonLd = graph(breadcrumb([{ name: 'Rates', path: PATH }]), campgroundWithOffers(`${SITE_URL}${PATH}`));

export default function Rates() {
    return (
        <div className="min-h-screen flex flex-col">
            <JsonLd data={jsonLd} />
            <Header />

            <main className="flex-1">
                {/* Page title */}
                <Section variant="dark" className="py-20 md:py-24 text-center">
                    <p className="text-ochre text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Pricing</p>
                    <h1 className="text-cream">Rates &amp; Reservations</h1>
                    <p className="text-cream/80 text-lg mt-3 tracking-wide">Site types, what&apos;s included and how to book</p>
                </Section>

                {/* Intro */}
                <Section variant="default">
                    <div className="max-w-3xl mx-auto space-y-5 text-lg text-foreground">
                        <p>
                            Nightly rates at Crawford Notch Campground depend on the type of site, the dates and the length of your stay, so
                            we quote them live rather than printing a price list that goes out of date. Pick your dates on Campspot and
                            you&apos;ll see the price for every open site, cabin and yurt before you pay.
                        </p>
                        <p>
                            Use the table below to choose the kind of stay that fits your group, then check availability. Want to pick a
                            specific spot? Browse the <Link href="/campground-map/" className="text-forest-green underline hover:no-underline">campground map</Link> first.
                        </p>
                        <div className="pt-2">
                            <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="accent" size="lg">
                                See Live Rates on Campspot
                            </Button>
                        </div>
                    </div>
                </Section>

                {/* Stay types table */}
                <Section variant="light">
                    <div className="text-center mb-10">
                        <p className="text-rust text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Compare</p>
                        <h2 className="text-bark-brown-dark">Site types and what&apos;s included</h2>
                        <div className="h-px w-12 bg-rust mx-auto mt-6" />
                    </div>
                    <div className="overflow-x-auto border border-bark-brown/15 rounded-sm bg-cream">
                        <table className="w-full min-w-[760px] text-left text-[0.95rem]">
                            <caption className="sr-only">Crawford Notch Campground stay types, capacity, amenities and hookups. Nightly rates are shown live on Campspot.</caption>
                            <thead className="bg-bark-brown-dark text-cream">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-semibold">Stay type</th>
                                    <th scope="col" className="px-4 py-3 font-semibold">Fits / sleeps</th>
                                    <th scope="col" className="px-4 py-3 font-semibold">Included</th>
                                    <th scope="col" className="px-4 py-3 font-semibold">Hookups</th>
                                    <th scope="col" className="px-4 py-3 font-semibold">Nightly rate</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stays.map((s, i) => (
                                    <tr key={s.type} className={i % 2 ? 'bg-tan-beige-light/60' : ''}>
                                        <th scope="row" className="px-4 py-3 font-semibold text-bark-brown-dark align-top">{s.type}</th>
                                        <td className="px-4 py-3 align-top">{s.fits}</td>
                                        <td className="px-4 py-3 align-top">{s.includes}</td>
                                        <td className="px-4 py-3 align-top">{s.power}</td>
                                        <td className="px-4 py-3 align-top">
                                            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-forest-green font-medium underline hover:no-underline whitespace-nowrap">
                                                Live on Campspot
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-sm text-muted mt-4">
                        All guests share the bathhouse with hot showers, potable water spigots and Saco River access. Cabins and yurts have
                        no running water or indoor plumbing; the bathhouse is close by. See <Link href="/cabins/" className="underline">cabins &amp; yurts</Link> and{' '}
                        <Link href="/campground/" className="underline">tent &amp; RV sites</Link> for more.
                    </p>
                </Section>

                {/* Booking terms */}
                <Section variant="default">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-10">
                            <p className="text-rust text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Good to Know</p>
                            <h2 className="text-bark-brown-dark">Booking terms and fees</h2>
                        </div>
                        <Card className="p-0 overflow-hidden">
                            <table className="w-full text-left">
                                <tbody>
                                    {terms.map(([k, v], i) => (
                                        <tr key={k} className={i % 2 ? 'bg-tan-beige-light/60' : ''}>
                                            <th scope="row" className="px-5 py-3.5 font-semibold text-bark-brown-dark align-top w-1/3">{k}</th>
                                            <td className="px-5 py-3.5 text-foreground">{v}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </Card>
                        <p className="text-center text-muted mt-6">
                            Full details are on our <Link href="/policies/" className="underline">policies</Link> and <Link href="/rules/" className="underline">rules</Link> pages.
                        </p>
                    </div>
                </Section>

                {/* Book / current rates */}
                <Section variant="burgundy" className="text-center py-16 md:py-20">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-cream">Current Rates &amp; Availability</h2>
                        <p className="text-cream/90 text-lg md:text-xl mt-5">
                            Summer and foliage weekends fill fast, especially riverside sites and cabins. Book through our reservation
                            partner, Campspot, for real-time availability and pricing, or call and we&apos;ll help you choose.
                        </p>
                        <div className="mt-8">
                            <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="primary" size="lg">
                                Check Rates &amp; Book on Campspot
                            </Button>
                        </div>
                        <p className="text-2xl mt-10 font-display">
                            <a href="tel:6033742779" className="text-ochre hover:text-cream transition-colors">
                                Questions? Call (603) 374-2779
                            </a>
                        </p>
                    </div>
                </Section>
            </main>

            <Footer />
        </div>
    );
}
