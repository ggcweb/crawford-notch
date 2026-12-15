import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { BOOKING_URL } from '@/lib/booking';
import { SITE_URL } from '@/lib/site';
import { breadcrumb, CAMPGROUND_ID, graph } from '@/lib/schema';

const PATH = '/crawford-notch-state-park-camping/';
const TITLE = 'Crawford Notch State Park Camping Guide';
const DESCRIPTION =
    "Camping at Crawford Notch State Park, NH: the park's 36-site Dry River Campground, nearby trails like Arethusa Falls and Mount Willard, the Willey House site, and our private campground under 2 miles away.";

export const metadata: Metadata = {
    alternates: { canonical: PATH },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        type: 'article',
        locale: 'en_US',
        siteName: 'Crawford Notch Campground',
        title: TITLE,
        description: DESCRIPTION,
        url: PATH,
        images: [{ url: '/image.jpg', width: 1830, height: 1396, alt: 'Autumn foliage along the Saco River at Crawford Notch, New Hampshire' }],
    },
};

const trails: { name: string; where: string; desc: string }[] = [
    {
        name: 'Arethusa Falls',
        where: 'Trailhead under 2 miles from camp',
        desc: "About 1.5 miles each way to one of the tallest waterfalls in New Hampshire, usually listed at around 140 feet. It's the most popular hike in the park, so start early on summer and foliage weekends; the trailhead lot fills.",
    },
    {
        name: 'Frankenstein Cliff',
        where: 'Shares the Arethusa Falls trailhead',
        desc: 'A steeper climb past the Frankenstein Trestle to open ledges above the Saco valley. Many hikers link it with Arethusa Falls as a loop of roughly 5 miles.',
    },
    {
        name: 'Ripley Falls',
        where: 'Off Route 302 at Willey House Station Road',
        desc: 'A short hike, about half a mile each way, to a long cascade sliding down a granite slab. A good pick for families and for days when you want an easy outing.',
    },
    {
        name: 'Mount Willard',
        where: 'Crawford Depot, at the top of the notch',
        desc: 'About 1.6 miles each way on a steady, well-graded trail to a ledge with the classic view straight down Crawford Notch. Big payoff for the effort; roughly 15 minutes north of camp by car.',
    },
];

const jsonLd = graph(
    breadcrumb([{ name: 'Crawford Notch State Park Camping', path: PATH }]),
    {
        '@type': 'Article',
        '@id': `${SITE_URL}${PATH}#article`,
        headline: 'Camping near Crawford Notch State Park',
        description: DESCRIPTION,
        url: `${SITE_URL}${PATH}`,
        image: `${SITE_URL}/image.jpg`,
        inLanguage: 'en-US',
        author: { '@id': CAMPGROUND_ID },
        publisher: { '@id': CAMPGROUND_ID },
        about: [
            { '@type': 'Park', name: 'Crawford Notch State Park', sameAs: 'https://www.nhstateparks.org/find-parks-trails/crawford-notch-state-park' },
            { '@id': CAMPGROUND_ID },
        ],
    },
);

export default function StateParkCamping() {
    return (
        <div className="min-h-screen flex flex-col">
            <JsonLd data={jsonLd} />
            <Header />

            <main className="flex-1">
                <Section variant="brand" className="py-20 md:py-24 text-center">
                    <p className="text-ochre text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Camping Guide</p>
                    <h1 className="text-cream">Camping near Crawford Notch State Park</h1>
                    <p className="text-cream/85 text-lg mt-3">Where to stay, what to hike and how to book</p>
                </Section>

                {/* Intro */}
                <Section variant="default">
                    <div className="max-w-3xl mx-auto space-y-6 text-lg text-foreground">
                        <p>
                            Crawford Notch State Park covers roughly 5,800 acres of the deep mountain pass that Route 302 follows through the
                            White Mountains, between Bartlett and Bretton Woods. It holds some of the best short hikes in New Hampshire,
                            the headwaters stretch of the Saco River, and the historic Willey House site. If you want to camp right in the
                            middle of it, you have two main choices: the state&apos;s own Dry River Campground, or a private campground
                            like ours.
                        </p>
                        <p>
                            Crawford Notch General Store &amp; Campground sits on Route 302 at the south end of the park, in Hart&apos;s
                            Location. We&apos;re one of the closest private campgrounds to the park: the Arethusa Falls trailhead and Dry
                            River Campground are both under 2 miles up the road, and the Willey House site is about 4.5 miles away.
                        </p>
                    </div>
                </Section>

                {/* Dry River vs us */}
                <Section variant="light">
                    <div className="text-center mb-12">
                        <p className="text-rust text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Where to Stay</p>
                        <h2 className="text-bark-brown-dark">Dry River Campground or a private campground?</h2>
                        <div className="h-px w-12 bg-rust mx-auto mt-6" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-7 max-w-5xl mx-auto">
                        <Card className="p-8 border-t-2 border-t-bark-brown">
                            <h3 className="text-bark-brown-dark mb-4">Dry River Campground (state park)</h3>
                            <p className="text-foreground mb-4">
                                Run by New Hampshire State Parks inside the park itself, Dry River has 36 wooded sites, with restrooms and
                                showers but no hookups. It&apos;s a lovely spot, and with so few sites it tends to book up well ahead for
                                summer and foliage weekends.
                            </p>
                            <p className="text-foreground">
                                Reservations go through New Hampshire State Parks at{' '}
                                <a href="https://www.nhstateparks.org/find-parks-trails/crawford-notch-state-park" target="_blank" rel="noopener noreferrer" className="text-forest-green underline hover:no-underline">nhstateparks.org</a>.
                                Check the park&apos;s site for current season dates and rates. We aren&apos;t affiliated with the state
                                campground.
                            </p>
                        </Card>
                        <Card className="p-8 border-t-2 border-t-forest-green">
                            <h3 className="text-forest-green mb-4">Crawford Notch Campground (us)</h3>
                            <ul className="space-y-3 list-none p-0 text-foreground">
                                {[
                                    '100 wooded and riverside sites on a 100-acre property along the Saco River',
                                    'Tent sites, RV sites with water and electric, rustic log cabins and yurts',
                                    'Bathhouse with clean restrooms and hot showers',
                                    'General store on site for supplies, snacks and local firewood',
                                    'Leashed pets welcome at most sites',
                                    'Family owned since 1962; book online any time',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3">
                                        <svg className="w-5 h-5 text-forest-green flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" /></svg>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>
                    <p className="text-center text-muted mt-8 max-w-3xl mx-auto">
                        If Dry River is full for your dates, or you want a cabin, a yurt or an RV hookup, we&apos;re the natural fallback,
                        and you&apos;re still minutes from every trailhead in the notch.
                    </p>
                </Section>

                {/* Trails */}
                <Section variant="dark">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-12">
                            <p className="text-ochre text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Hiking</p>
                            <h2 className="text-cream">Trails in Crawford Notch State Park</h2>
                            <p className="text-cream/80 text-lg mt-3">All within a short drive of your campsite</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-7">
                            {trails.map((t) => (
                                <Card key={t.name} variant="inset" className="p-8">
                                    <div className="flex items-start gap-3 mb-3">
                                        <Icon name="boot" className="w-6 h-6 text-ochre flex-shrink-0 mt-1" />
                                        <h3 className="text-cream">{t.name}</h3>
                                    </div>
                                    <p className="text-ochre text-sm font-semibold tracking-wide uppercase mb-4">{t.where}</p>
                                    <p className="text-cream/90">{t.desc}</p>
                                </Card>
                            ))}
                        </div>
                        <p className="text-cream/75 text-sm mt-8 text-center max-w-3xl mx-auto">
                            Distances are approximate, round-number figures for planning. Check a current trail map and conditions before you
                            go; trails are rocky and wet in spring, and cell service is spotty through the notch.
                        </p>
                    </div>
                </Section>

                {/* Willey House */}
                <Section variant="default">
                    <div className="max-w-3xl mx-auto space-y-6 text-lg text-foreground">
                        <p className="text-rust text-sm uppercase tracking-[0.2em] font-semibold">History</p>
                        <h2 className="text-bark-brown-dark">The Willey House site</h2>
                        <p>
                            In August 1826, after a summer of drought, a violent storm sent landslides down the slopes of the notch. The
                            Willey family fled their house in the dark, and the slide killed all seven of them along with two hired men.
                            The house itself was left standing: the debris split around it. The story drew visitors to Crawford Notch for
                            decades and helped put the White Mountains on the map.
                        </p>
                        <p>
                            The house is long gone, but the site is now the park&apos;s main stop on Route 302, with historical markers, a
                            pond with mountain views, and seasonal visitor facilities. It&apos;s an easy first stop on the day you arrive,
                            about 4.5 miles north of the campground.
                        </p>
                    </div>
                </Section>

                {/* Plan your trip */}
                <Section variant="light">
                    <div className="max-w-3xl mx-auto space-y-6 text-lg text-foreground">
                        <p className="text-rust text-sm uppercase tracking-[0.2em] font-semibold">Plan Your Stay</p>
                        <h2 className="text-bark-brown-dark">Making a base camp in the notch</h2>
                        <p>
                            Staying at the south end of the park puts the waterfalls and the Willey House to the north, and Attitash,
                            Story Land and North Conway to the south. Bretton Woods and the Mount Washington Cog Railway are about 20
                            minutes away, and North Conway village about 35. Our{' '}
                            <Link href="/crawford-notch/" className="text-forest-green underline hover:no-underline">Crawford Notch visitor guide</Link>{' '}
                            walks the whole Route 302 drive stop by stop, and the{' '}
                            <Link href="/activities/" className="text-forest-green underline hover:no-underline">activities</Link>{' '}
                            page covers day trips beyond the notch.
                        </p>
                        <p>
                            On rainy days, the Saco River and the{' '}
                            <Link href="/general-store/" className="text-forest-green underline hover:no-underline">general store</Link>{' '}
                            are right in camp. One house rule to know before you pack: please don&apos;t bring firewood from home. We sell
                            local firewood at the store, which helps keep invasive pests out of the forest.
                        </p>
                    </div>
                </Section>

                {/* Reserve */}
                <Section variant="burgundy" className="text-center py-16 md:py-20">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-cream">How to reserve with us</h2>
                        <p className="text-cream/90 text-lg md:text-xl mt-5">
                            Book online through Campspot to see live availability and pick your exact site, or call the store. Full
                            payment is due at booking, and summer and foliage weekends fill fast, so reserve early.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                            <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="accent" size="lg">
                                Check Availability
                            </Button>
                            <Button href="/rates/" variant="outline" size="lg" className="!border-cream !text-cream hover:!bg-cream hover:!text-deep-burgundy">
                                Site Types &amp; Rates
                            </Button>
                        </div>
                        <p className="text-2xl mt-10 font-display">
                            <a href="tel:6033742779" className="text-ochre hover:text-cream transition-colors">(603) 374-2779</a>
                        </p>
                    </div>
                </Section>
            </main>

            <Footer />
        </div>
    );
}
