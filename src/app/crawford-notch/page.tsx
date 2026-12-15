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
import { SITE_URL } from '@/lib/site';
import { breadcrumb, CAMPGROUND_ID, graph } from '@/lib/schema';

/**
 * Visitor guide for the generic "crawford notch" search (informational intent).
 * Figures are rounded and sourced from NH State Parks, the AMC, Conway Scenic Railroad
 * and USFS material (checked Dec 2026); keep them in sync with /crawford-notch-state-park-camping/.
 */

const PATH = '/crawford-notch/';
const TITLE = 'Crawford Notch, NH: Things to Do, Hikes & Scenic Drive Guide';
const DESCRIPTION =
    "A local's guide to Crawford Notch, NH: where it is, the Route 302 drive mile by mile, Arethusa Falls, Mount Willard and other hikes, the Willey House story, the Notch train, and the best time to visit.";

export const metadata: Metadata = {
    alternates: { canonical: PATH },
    title: { absolute: TITLE },
    description: DESCRIPTION,
    openGraph: {
        type: 'article',
        locale: 'en_US',
        siteName: 'Crawford Notch Campground',
        title: TITLE,
        description: DESCRIPTION,
        url: PATH,
        images: [{ url: '/image.jpg', width: 1830, height: 1396, alt: 'Autumn foliage along the Saco River in Crawford Notch, New Hampshire' }],
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/image.jpg'] },
};

const quickFacts: { label: string; value: string }[] = [
    { label: 'Where', value: "US Route 302 between Bartlett and Bretton Woods, Hart's Location, NH" },
    { label: 'State park', value: 'About 5,775 acres, run by NH State Parks' },
    { label: 'Height of the pass', value: 'About 1,900 ft at the Gateway, by Saco Lake' },
    { label: 'Road', value: 'Route 302 is open all year; no entry fee to drive through' },
    { label: 'From North Conway', value: 'About 28 miles, roughly 45 minutes to the top of the notch' },
    { label: 'Cell service', value: 'Spotty to none through most of the notch' },
];

/** South-to-north along Route 302, with approximate distances from our campground (1138 US-302). */
const drive: { mile: string; name: string; desc: string }[] = [
    {
        mile: 'Mile 0',
        name: 'Crawford Notch Campground & General Store',
        desc: 'Our campground and store sit on the Saco River at the south end of the notch. Last stop for ice, snacks and firewood before the park.',
    },
    {
        mile: '~1.5 mi',
        name: 'Arethusa Falls trailhead & Dry River Campground',
        desc: "Turn left onto Arethusa Falls Road for the trail to New Hampshire's tallest single-drop waterfall; the Frankenstein Trestle, a 500-foot curved railroad bridge about 85 feet up, spans the hillside right above the lower lot. The state park's Dry River Campground is just up the highway.",
    },
    {
        mile: '~4.5 mi',
        name: 'Willey House historic site',
        desc: 'The park\'s main stop: the 1826 landslide site, a pond with views up to Mount Willey, picnic tables and seasonal restrooms. Just before it, Willey House Station Road leads to the Ripley Falls trail, and the Webster Cliff Trail (the Appalachian Trail) leaves the highway nearby.',
    },
    {
        mile: '~8 mi',
        name: 'Flume Cascade & Silver Cascade',
        desc: 'Two long roadside cascades on the right as the road climbs the last steep pitch. Pull-offs are small, so go slowly and park fully off the pavement.',
    },
    {
        mile: '~9 mi',
        name: 'The Gateway, Saco Lake & Crawford Depot',
        desc: 'The narrow rock gap at the top of the notch. Saco Lake, the source of the Saco River, is right beside the road; Crawford Depot and the AMC Highland Center are across the way, with the Mount Willard and Elephant Head trails.',
    },
    {
        mile: '~12 mi',
        name: 'Bretton Woods',
        desc: 'Past the notch the valley opens to the Omni Mount Washington Hotel, the Bretton Woods ski area and the road to the Mount Washington Cog Railway.',
    },
];

const hikes: { name: string; stats: string; level: string; desc: string }[] = [
    {
        name: 'Arethusa Falls',
        stats: 'About 1.5 mi each way',
        level: 'Moderate',
        desc: "The signature hike. The AMC puts the falls at about 140 feet (early surveys said 176), the tallest single drop in New Hampshire. Best after rain and in spring; the lot fills by mid-morning on summer and foliage weekends.",
    },
    {
        name: 'Mount Willard',
        stats: 'About 1.6 mi each way',
        level: 'Easy to moderate',
        desc: 'A steady old carriage road from Crawford Depot to a ledge with the classic postcard view straight down the U-shaped notch. The best payoff for the effort in the park.',
    },
    {
        name: 'Ripley Falls',
        stats: 'About 0.5 mi each way',
        level: 'Easy',
        desc: 'A short walk from Willey House Station Road to a long cascade sliding down a granite slab. A good first hike for kids.',
    },
    {
        name: 'Frankenstein Cliff',
        stats: '~5 mi loop with Arethusa Falls',
        level: 'Moderate to strenuous',
        desc: 'Climbs past the base of the Frankenstein Trestle to open ledges over the Saco valley. In winter the cliff is one of the best-known ice-climbing areas in the East.',
    },
    {
        name: 'Elephant Head',
        stats: 'About 0.3 mi each way',
        level: 'Easy',
        desc: 'A quick climb from the Gateway to a granite knob (it really does look like an elephant from the road) with a view down the notch. Ideal at sunset.',
    },
    {
        name: 'Webster Cliff (Appalachian Trail)',
        stats: 'About 6.5 mi round trip to Mount Webster',
        level: 'Strenuous',
        desc: 'The Appalachian Trail crosses Route 302 in the notch and climbs the east wall on steep, rocky switchbacks to cliff-top views of the whole pass.',
    },
];

const seasons: { icon: IconName; name: string; desc: string }[] = [
    {
        icon: 'leaf',
        name: 'Late September to mid-October',
        desc: 'Peak foliage. The busiest and most beautiful time; trailhead lots fill early and campsites book months ahead.',
    },
    {
        icon: 'water',
        name: 'June to August',
        desc: 'Warm days, cold river swims, every trail open, and the train running through the notch most days.',
    },
    {
        icon: 'pine',
        name: 'Late May and early June',
        desc: 'Waterfalls at full volume and quiet trails. Bring bug spray: black flies are out in force.',
    },
    {
        icon: 'mountain',
        name: 'November to April',
        desc: 'Ice climbing on Frankenstein Cliff, snowshoeing and the winter train. Route 302 stays plowed, but park facilities are closed.',
    },
];

const faqs: { q: string; a: string }[] = [
    {
        q: 'Where is Crawford Notch?',
        a: "Crawford Notch is a mountain pass in the White Mountains of New Hampshire, on US Route 302 between Bartlett and Bretton Woods (the town of Carroll), mostly in the tiny town of Hart's Location. It's about 45 minutes northwest of North Conway and 2.5 to 3 hours north of Boston.",
    },
    {
        q: 'Is Crawford Notch worth visiting?',
        a: "Yes. In one 9-mile stretch of road you get New Hampshire's tallest single-drop waterfall, one of the best short-hike views in the White Mountains (Mount Willard), roadside cascades, the source of the Saco River and the Willey House history, all inside a state park with no fee to drive through.",
    },
    {
        q: 'Does it cost anything to visit Crawford Notch State Park?',
        a: 'There is no fee to drive Route 302 through the notch or to use the trailheads along it. Camping at the state park\'s Dry River Campground is paid; check nhstateparks.org for current rates.',
    },
    {
        q: 'How long does it take to drive through Crawford Notch?',
        a: 'About 15 to 20 minutes without stops from our campground at the south end to the Gateway at the top. Most visitors spend a half day to a full day with a hike and a few pull-offs.',
    },
    {
        q: 'What is the easiest waterfall hike in Crawford Notch?',
        a: 'Ripley Falls, about half a mile each way from Willey House Station Road. Flume Cascade and Silver Cascade can be seen from the roadside with no hike at all.',
    },
    {
        q: 'Where can I stay in Crawford Notch?',
        a: "Inside the park there's the state's 36-site Dry River Campground. At the top of the notch is the AMC Highland Center lodge. Our family-owned campground at the south end has tent and RV sites, rustic cabins and yurts on the Saco River, under 2 miles from the Arethusa Falls trailhead.",
    },
    {
        q: 'Is Route 302 through Crawford Notch open in winter?',
        a: 'Yes. Route 302 is a state highway and is plowed year-round, though it can close briefly in major storms. Park facilities like the Willey House are seasonal.',
    },
];

const jsonLd = graph(
    breadcrumb([{ name: 'Crawford Notch Guide', path: PATH }]),
    {
        '@type': 'Article',
        '@id': `${SITE_URL}${PATH}#article`,
        headline: 'Crawford Notch, NH: a visitor guide',
        description: DESCRIPTION,
        url: `${SITE_URL}${PATH}`,
        image: `${SITE_URL}/image.jpg`,
        inLanguage: 'en-US',
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        author: { '@id': CAMPGROUND_ID },
        publisher: { '@id': CAMPGROUND_ID },
        about: { '@id': `${SITE_URL}${PATH}#place` },
        mentions: [
            { '@type': 'Park', name: 'Crawford Notch State Park', sameAs: 'https://www.nhstateparks.org/find-parks-trails/crawford-notch-state-park' },
            { '@type': 'TouristAttraction', name: 'Arethusa Falls', sameAs: 'https://en.wikipedia.org/wiki/Arethusa_Falls' },
            { '@type': 'TouristAttraction', name: 'Mount Willard' },
            { '@type': 'TouristAttraction', name: 'Willey House historic site' },
            { '@id': CAMPGROUND_ID },
        ],
    },
    {
        '@type': ['TouristDestination', 'Place'],
        '@id': `${SITE_URL}${PATH}#place`,
        name: 'Crawford Notch',
        description: 'A major mountain pass through the White Mountains of New Hampshire on US Route 302, largely protected as Crawford Notch State Park.',
        sameAs: ['https://en.wikipedia.org/wiki/Crawford_Notch'],
        geo: { '@type': 'GeoCoordinates', latitude: 44.2134, longitude: -71.4106 },
        containedInPlace: { '@type': 'State', name: 'New Hampshire' },
        touristType: ['Hikers', 'Campers', 'Leaf peepers', 'Families', 'Rail enthusiasts'],
    },
    {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${PATH}#faq`,
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
);

const link = 'text-forest-green underline hover:no-underline';

export default function CrawfordNotchGuide() {
    return (
        <div className="min-h-screen flex flex-col">
            <JsonLd data={jsonLd} />
            <Header />

            <main className="flex-1">
                <Section variant="brand" className="py-20 md:py-24 text-center">
                    <p className="text-ochre text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Visitor Guide</p>
                    <h1 className="text-cream">Crawford Notch, New Hampshire: Things to Do, Hikes &amp; the Scenic Drive</h1>
                    <p className="text-cream/85 text-lg mt-3">From the family that has camped at the foot of the notch since 1962</p>
                </Section>

                {/* Intro + quick facts */}
                <Section variant="default">
                    <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
                        <div className="lg:col-span-3 space-y-6 text-lg text-foreground">
                            <p>
                                <strong>Crawford Notch</strong> is the deep, U-shaped pass that carries US Route 302 through the heart of the White
                                Mountains, between Bartlett and Bretton Woods. Glaciers carved it; the Saco River starts at its top, in little
                                Saco Lake; and most of it is protected as <strong>Crawford Notch State Park</strong>. In about nine miles of road you
                                pass New Hampshire&apos;s tallest single-drop waterfall, a string of roadside cascades, the Willey House landslide
                                site and the trail to one of the best short-hike views in New England.
                            </p>
                            <p>
                                The notch takes its name from the Crawford family, who ran the first inns here in the early 1800s and cut the
                                Crawford Path up Mount Washington in 1819, often called the oldest continuously used hiking trail in America.
                                Today you can still hike it, ride a train across its cliffs, or just drive it with the windows down.
                            </p>
                            <p>
                                We&apos;ve run <Link href="/" className={link}>Crawford Notch Campground</Link> at the south end of the notch
                                since 1962, and this is the guide we&apos;d give a friend: what to see, in what order, and when to go.
                            </p>
                        </div>
                        <Card className="lg:col-span-2 p-8 border-t-2 border-t-forest-green self-start">
                            <h2 className="text-bark-brown-dark text-2xl mb-5">Crawford Notch at a glance</h2>
                            <dl className="space-y-4">
                                {quickFacts.map((f) => (
                                    <div key={f.label}>
                                        <dt className="text-rust text-sm font-semibold uppercase tracking-wide">{f.label}</dt>
                                        <dd className="text-foreground">{f.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </Card>
                    </div>
                </Section>

                {/* The drive */}
                <Section variant="light">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <p className="text-rust text-sm uppercase tracking-[0.2em] mb-4 font-semibold">The Scenic Drive</p>
                            <h2 className="text-bark-brown-dark">Driving Crawford Notch on Route 302, stop by stop</h2>
                            <p className="text-muted text-lg mt-3">South to north, with approximate miles from our campground</p>
                            <div className="h-px w-12 bg-rust mx-auto mt-6" />
                        </div>
                        <ol className="list-none p-0 space-y-5">
                            {drive.map((s) => (
                                <li key={s.name} className="flex gap-5 items-start">
                                    <span className="w-24 flex-shrink-0 text-forest-green font-display text-lg pt-0.5">{s.mile}</span>
                                    <div>
                                        <h3 className="text-bark-brown-dark text-xl mb-1">{s.name}</h3>
                                        <p className="text-foreground">{s.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <p className="text-muted text-sm mt-8">
                            Mileages are rounded for planning. Coming from North Conway, take Route 16 north to Glen, then Route 302 west through
                            Bartlett; we&apos;re on the left just before the park. See <Link href="/directions/" className={link}>directions</Link>.
                        </p>
                    </div>
                </Section>

                {/* Hikes */}
                <Section variant="dark">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-12">
                            <p className="text-ochre text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Hiking</p>
                            <h2 className="text-cream">The best hikes in Crawford Notch</h2>
                            <p className="text-cream/80 text-lg mt-3">From a 10-minute scramble to the Appalachian Trail</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-7">
                            {hikes.map((h) => (
                                <Card key={h.name} variant="inset" className="p-8">
                                    <div className="flex items-start gap-3 mb-3">
                                        <Icon name="boot" className="w-6 h-6 text-ochre flex-shrink-0 mt-1" />
                                        <h3 className="text-cream">{h.name}</h3>
                                    </div>
                                    <p className="text-ochre text-sm font-semibold tracking-wide uppercase mb-1">{h.stats}</p>
                                    <p className="text-cream/70 text-sm mb-4">{h.level}</p>
                                    <p className="text-cream/90">{h.desc}</p>
                                </Card>
                            ))}
                        </div>
                        <p className="text-cream/75 text-sm mt-8 text-center max-w-3xl mx-auto">
                            Distances and elevation are approximate. Trails here are rocky, steep in places and wet in spring; carry a map,
                            layers and a headlamp, and don&apos;t count on cell service.
                        </p>
                    </div>
                </Section>

                {/* More things to do */}
                <Section variant="default">
                    <div className="max-w-4xl mx-auto space-y-10 text-lg text-foreground">
                        <div className="text-center">
                            <p className="text-rust text-sm uppercase tracking-[0.2em] mb-4 font-semibold">Beyond the Trails</p>
                            <h2 className="text-bark-brown-dark">More things to do in Crawford Notch</h2>
                            <div className="h-px w-12 bg-rust mx-auto mt-6" />
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-bark-brown-dark">Visit the Willey House site</h3>
                            <p>
                                In late August 1826, after a dry summer, a storm loosened landslides all down the notch. The Willey family ran
                                from their house in the dark, and all seven of them, along with two hired men, were killed. The house itself was
                                left standing: the slide split around a ledge behind it. The story made the notch famous, inspired a Hawthorne
                                short story, and drew the first tourists to the White Mountains. Today the site has markers, a pond and picnic
                                tables, about 4.5 miles north of our campground.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-bark-brown-dark">Ride the train through the notch</h3>
                            <p>
                                The railroad through Crawford Notch was finished in 1875 and was considered an engineering marvel. Today the{' '}
                                <a href="https://www.conwayscenic.com/" target="_blank" rel="noopener noreferrer" className={link}>Conway Scenic Railroad</a>{' '}
                                runs its Mountaineer from North Conway through the notch, crossing the curved Frankenstein Trestle and the Willey
                                Brook Bridge high on the west wall: about four hours round trip, with dome-car seating, from spring through
                                foliage and on select winter dates.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-bark-brown-dark">Swim, fish and paddle the upper Saco</h3>
                            <p>
                                The Saco River is born at Saco Lake by the Gateway and tumbles down the length of the notch. Below the park it
                                runs right through our campground, with cold, clear swimming holes and trout water. A New Hampshire
                                fishing license is required. For the calmer, sandy-beach stretches downstream, see our sister lodge&apos;s{' '}
                                <a href="https://www.sacoriverlodgeandsuites.com/saco-river/" className={link}>Saco River tubing and access guide</a>.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-bark-brown-dark">Stop at the top: the Highland Center and Saco Lake</h3>
                            <p>
                                The Appalachian Mountain Club&apos;s Highland Center lodge and the restored Crawford Depot sit at the top of the notch
                                and are a good place for trail information, restrooms and maps. Saco Lake is a two-minute walk away, and the
                                Gateway rock cut is right there for the classic photo looking south.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-bark-brown-dark">Look up at night</h3>
                            <p>
                                There are almost no lights in the notch. On a clear, moonless night the Milky Way is easy to see from the
                                campground and the Willey House pond.
                            </p>
                        </div>
                    </div>
                </Section>

                {/* Seasons */}
                <Section variant="light">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-12">
                            <p className="text-rust text-sm uppercase tracking-[0.2em] mb-4 font-semibold">When to Go</p>
                            <h2 className="text-bark-brown-dark">The best time to visit Crawford Notch</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            {seasons.map((s) => (
                                <Card key={s.name} className="p-7 flex gap-5 items-start">
                                    <span className="w-12 h-12 flex items-center justify-center bg-forest-green-light text-forest-green rounded-sm flex-shrink-0">
                                        <Icon name={s.icon} className="w-6 h-6" />
                                    </span>
                                    <div>
                                        <h3 className="text-bark-brown-dark text-xl mb-1">{s.name}</h3>
                                        <p className="text-foreground">{s.desc}</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* Where to stay */}
                <Section variant="default">
                    <div className="max-w-3xl mx-auto space-y-6 text-lg text-foreground">
                        <p className="text-rust text-sm uppercase tracking-[0.2em] font-semibold">Where to Stay</p>
                        <h2 className="text-bark-brown-dark">Staying in Crawford Notch</h2>
                        <p>
                            There are only a handful of places to sleep inside the notch itself. The state park&apos;s Dry River Campground
                            has 36 wooded sites with no hookups and fills quickly; the AMC Highland Center at the top is a full-service lodge.
                            Our <Link href="/campground/" className={link}>campground</Link> at the south end has 100 wooded tent and RV sites
                            (RV sites with water and electric), plus rustic <Link href="/cabins/" className={link}>cabins and yurts</Link>, a bathhouse with hot
                            showers and a <Link href="/general-store/" className={link}>general store</Link>, all on the Saco River.
                        </p>
                        <p>
                            Comparing the state campground with ours? Our{' '}
                            <Link href="/crawford-notch-state-park-camping/" className={link}>Crawford Notch State Park camping guide</Link>{' '}
                            lays it out side by side. For day trips beyond the notch, from Story Land to the Cog Railway, see{' '}
                            <Link href="/activities/" className={link}>campground activities and nearby attractions</Link>.
                        </p>
                    </div>
                </Section>

                {/* FAQ */}
                <Section variant="light">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-10">
                            <p className="text-rust text-sm uppercase tracking-[0.2em] mb-4 font-semibold">FAQ</p>
                            <h2 className="text-bark-brown-dark">Crawford Notch questions, answered</h2>
                        </div>
                        <div className="space-y-6">
                            {faqs.map((f) => (
                                <div key={f.q} className="border-b border-bark-brown/15 pb-6">
                                    <h3 className="text-bark-brown-dark text-xl mb-2">{f.q}</h3>
                                    <p className="text-foreground">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* Reserve */}
                <Section variant="burgundy" className="text-center py-16 md:py-20">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-cream">Make the notch your base camp</h2>
                        <p className="text-cream/90 text-lg md:text-xl mt-5">
                            Wake up on the Saco River, under 2 miles from the Arethusa Falls trailhead. Book online through Campspot to pick your
                            exact site, or call the store.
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
