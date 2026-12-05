import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { BOOKING_URL } from '@/lib/booking';
import { BUSINESS, SITE_URL } from '@/lib/site';
import { breadcrumb, CAMPGROUND_ID, geo, graph, officeHours, postalAddress, STORE_ID } from '@/lib/schema';

const PATH = '/general-store/';
const TITLE = 'General Store in Crawford Notch, NH';
const DESCRIPTION =
    "The Crawford Notch General Store on Route 302 in Hart's Location, NH: camping supplies, snacks, essentials and local firewood, plus campground check-in. Office hours 8 AM to 8 PM.";

export const metadata: Metadata = {
    alternates: { canonical: PATH },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        type: 'website',
        locale: 'en_US',
        siteName: 'Crawford Notch Campground',
        title: TITLE,
        description: DESCRIPTION,
        url: PATH,
        images: [{ url: '/image.jpg', width: 1830, height: 1396, alt: 'Autumn foliage along the Saco River at Crawford Notch, New Hampshire' }],
    },
};

const carries: { icon: IconName; title: string; desc: string }[] = [
    { icon: 'firewood', title: 'Local Firewood', desc: "The only firewood allowed in camp. Outside wood can carry invasive pests, so please buy yours here rather than bringing it from home." },
    { icon: 'tent', title: 'Camping Supplies', desc: 'The things that get left on the kitchen counter: the bits and pieces that keep a campsite running.' },
    { icon: 'bag', title: 'Snacks', desc: 'Something for the trail, the campfire or the drive home.' },
    { icon: 'store', title: 'Essentials', desc: "Everyday basics, so a forgotten item doesn't mean a drive back down the notch." },
];

const jsonLd = graph(
    breadcrumb([{ name: 'General Store', path: PATH }]),
    {
        '@type': 'Store',
        '@id': STORE_ID,
        name: 'Crawford Notch General Store',
        url: `${SITE_URL}${PATH}`,
        image: `${SITE_URL}/banner.jpg`,
        description: 'General store at Crawford Notch Campground on Route 302 with camping supplies, snacks, essentials and local firewood; also the campground check-in office.',
        telephone: BUSINESS.telephone,
        address: postalAddress,
        geo,
        openingHoursSpecification: officeHours,
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.name + ', ' + BUSINESS.streetAddress + ", Hart's Location, NH")}`,
        paymentAccepted: 'Cash, Credit Card',
        currenciesAccepted: 'USD',
        containedInPlace: { '@id': CAMPGROUND_ID },
        parentOrganization: { '@id': CAMPGROUND_ID },
    },
);

export default function GeneralStore() {
    return (
        <div className="min-h-screen flex flex-col">
            <JsonLd data={jsonLd} />
            <Header />

            <main className="flex-1">
                <Section variant="dark" className="py-20 md:py-24 text-center">
                    <p className="text-ochre text-sm uppercase tracking-[0.2em] mb-4 font-semibold">On Route 302</p>
                    <h1 className="text-cream">The Crawford Notch General Store</h1>
                    <p className="text-cream/80 text-xl mt-3 font-display italic">Everything you forgot, right in camp</p>
                </Section>

                {/* Intro */}
                <Section variant="default">
                    <div className="max-w-3xl mx-auto space-y-6 text-lg text-foreground">
                        <p>
                            The general store is the front door of Crawford Notch Campground, the family-owned campground we&apos;ve run
                            since 1962. It sits right on Route 302 in Hart&apos;s Location, at the south end of Crawford Notch
                            State Park, and it&apos;s where every stay begins: you check in at the store, we verify your details and collect signatures, and you pick up the
                            key card for your site, cabin or yurt.
                        </p>
                        <p>
                            It&apos;s also the closest place to grab what you forgot. Cell service drops out about four miles before you
                            reach us and the nearest towns are a winding drive away in either direction, so a store in camp saves a lot of
                            back-and-forth.
                        </p>
                        <p>
                            A few things worth knowing before you arrive: there&apos;s
                            no Wi-Fi at the campground, so download maps and confirmations ahead of time, and if you&apos;re visiting
                            friends who are camping with us, register at the office when you arrive (day visitors leave by 9 PM).
                        </p>
                    </div>
                </Section>

                {/* What we carry */}
                <Section variant="brand">
                    <div className="text-center mb-12">
                        <p className="text-ochre text-sm uppercase tracking-[0.2em] mb-4 font-semibold">On the Shelves</p>
                        <h2 className="text-cream">What the store carries</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        {carries.map((c) => (
                            <div key={c.title} className="flex gap-5 items-start p-7 border border-cream/15 rounded-sm">
                                <Icon name={c.icon} className="w-9 h-9 text-ochre flex-shrink-0" />
                                <div>
                                    <h3 className="text-cream text-xl mb-2">{c.title}</h3>
                                    <p className="text-cream/85">{c.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-cream/85 text-center mt-10 max-w-2xl mx-auto">
                        Staying in a cabin or yurt? They&apos;re rustic, so bring your own bedding, towels and cooking gear, and check our{' '}
                        <Link href="/cabins/" className="text-ochre underline hover:no-underline">packing list</Link> before you leave home.
                    </p>
                    <p className="text-cream/80 text-center mt-4 max-w-2xl mx-auto">
                        Stock changes through the season. If you&apos;re counting on a particular item, give us a call before you
                        head up the notch.
                    </p>
                </Section>

                {/* Hours & location */}
                <Section variant="light">
                    <div className="grid md:grid-cols-2 gap-7 max-w-5xl mx-auto">
                        <Card className="p-8 border-t-2 border-t-forest-green">
                            <h2 className="text-bark-brown-dark text-2xl mb-5">Hours &amp; check-in</h2>
                            <ul className="space-y-3 list-none p-0 text-foreground">
                                {[['Office hours', '8 AM – 8 PM'], ['Site check-in', '1:00 PM'], ['Cabin check-in', '3:00 PM'], ['Check-out', '11:00 AM']].map(([k, v]) => (
                                    <li key={k} className="flex justify-between border-b border-bark-brown/10 pb-2">
                                        <span className="font-medium">{k}</span>
                                        <span className="text-forest-green font-semibold">{v}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-muted mt-5 text-[0.95rem]">
                                The campground is seasonal. Arriving late? Call ahead so we can plan for you. The campground gate is locked
                                from 10 PM to 8 AM (you can always get out). We take cash and major credit cards.
                            </p>
                        </Card>
                        <Card className="p-8 border-t-2 border-t-rust">
                            <h2 className="text-bark-brown-dark text-2xl mb-5">Finding the store</h2>
                            <p className="text-foreground mb-4">
                                <span className="font-semibold">Crawford Notch General Store &amp; Campground</span>
                                <br />
                                1138 US Route 302, Hart&apos;s Location, NH 03812
                            </p>
                            <p className="text-foreground mb-4">
                                About 35 minutes from North Conway and 20 minutes from Bretton Woods, on the Saco River just below
                                the Arethusa Falls trailhead.
                            </p>
                            <p className="text-foreground mb-6">
                                <a href="tel:6033742779" className="text-forest-green font-semibold underline hover:no-underline">(603) 374-2779</a>
                            </p>
                            <Button href="/directions/" variant="outline">Directions</Button>
                        </Card>
                    </div>
                </Section>

                {/* Stay */}
                <Section variant="burgundy" className="text-center py-16 md:py-20">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-cream">Stay a night or a week</h2>
                        <p className="text-cream/90 text-lg md:text-xl mt-5">
                            Behind the store are 100 wooded and riverside tent and RV sites, rustic log cabins and yurts, a bathhouse with
                            hot showers and the Saco River. Read the{' '}
                            <Link href="/crawford-notch-state-park-camping/" className="text-ochre underline hover:no-underline">Crawford Notch State Park camping guide</Link>{' '}
                            for trails close by.
                        </p>
                        <div className="mt-8">
                            <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="accent" size="lg">
                                Book Your Stay
                            </Button>
                        </div>
                    </div>
                </Section>
            </main>

            <Footer />
        </div>
    );
}
