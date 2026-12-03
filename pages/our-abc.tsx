import Head from 'next/head'

const beacons = [
  {
    number: '01',
    name: 'Anssi Ylisaukko-oja',
    note: 'who gave us a new way to see our name',
    href: 'https://aibowfi.blogspot.com/2026/12/beacon-01-anssi-ylisaukko-oja.html',
  },
  {
    number: '02',
    name: 'Hiruna Sennath',
    note: 'who gave AIBOW its face',
    href: 'https://aibowfi.blogspot.com/2026/12/beacon-02-hiruna-sennath.html',
  },
  {
    number: '03',
    name: 'Suranga Prasad',
    note: 'who built our home online',
    href: 'https://aibowfi.blogspot.com/2026/12/beacon-03-suranga.html',
  },
  {
    number: '04',
    name: 'Elisa Hartikka',
    note: 'who reminds us that good design is made for print',
    href: 'https://aibowfi.blogspot.com/2026/12/beacon-04-elisa-hartikka.html',
  },
]

const socialLinks = [
  { label: 'aibow.fi', href: 'https://aibow.fi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/aibowave/' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1AN6Hk7ugp/?mibextid=wwXIfr' },
  { label: 'Instagram', href: 'https://www.instagram.com/aibow.fi/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@aibowfi' },
]

export default function OurAbcPage() {
  return (
    <>
      <Head>
        <title>Our ABC - AIBO Wave</title>
        <meta
          name="description"
          content="Introducing the AIBOW Beacon Circle, our thank-you to the people who helped AIBOW see a little further."
        />
      </Head>

      <article className="bg-lime-50">
        <header className="max-w-3xl mx-auto px-6 pt-20 pb-10 text-center">
          <p className="text-sm uppercase tracking-wide text-gray-500 mb-4">November 18, 2026</p>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Our ABC</h1>
          <p className="text-2xl md:text-3xl font-semibold text-accent">
            Introducing the AIBOW Beacon Circle
          </p>
        </header>

        <figure className="max-w-4xl mx-auto px-6 pb-12">
          <img
            src="/our-abc/beacons.jpeg"
            alt="Meet our first Beacons"
            className="w-full rounded-xl shadow-sm"
          />
          <figcaption className="text-center text-sm text-gray-500 mt-3">OurABC</figcaption>
        </figure>

        <div className="max-w-3xl mx-auto px-6 pb-20 space-y-6 text-lg leading-relaxed text-gray-700">
          <p>
            Every journey begins with a few people who believe in it before anyone else does. They give their time, share an idea at the right moment, or simply say, &quot;Keep going.&quot; At AIBOW, we wanted a way to thank them properly.
          </p>
          <p>
            So today we&apos;re opening <strong>our ABC, the AIBOW Beacon Circle.</strong>
          </p>

          <h2 className="text-3xl font-bold text-gray-900 pt-6">Why a Beacon Circle?</h2>
          <p>
            A beacon is a light that shows the way. The people in our Beacon Circle have shared their time, ideas and encouragement with us, and each of them has helped{' '}
            <a href="https://aibow.fi" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
              AIBOW
            </a>{' '}
            see a little further.
          </p>
          <p>
            The Beacon Circle is our thank-you to them. It&apos;s also a way to shine a light back on their own work, so that you can meet them, discover what they do, and connect with those who inspire you. Each Beacon shared their own story with us and approved their profile.
          </p>

          <figure className="py-4">
            <img
              src="/our-abc/voyager.jpeg"
              alt="Illustration of a dotted line of light stretching one light-day from Earth to Voyager 1"
              className="w-full rounded-xl shadow-sm"
            />
            <figcaption className="text-base text-gray-600 mt-4">
              On 18 November 2026 at 12:16 Helsinki time, Voyager 1 reached one light-day from Earth, carrying music and greetings from humanity into the stars. We chose this moment to open our Beacon Circle, because AIBOW was born to carry stories and wisdom forward, one light at a time.
            </figcaption>
          </figure>

          <h2 className="text-3xl font-bold text-gray-900 pt-6">Meet our first Beacons</h2>
          <p>
            Over the coming days, we&apos;ll introduce the first four members of our Beacon Circle, one by one:
          </p>
          <ul className="space-y-4">
            {beacons.map((beacon) => (
              <li key={beacon.number} className="bg-white border border-border rounded-xl p-5">
                <p className="text-sm font-semibold text-accent mb-1">Beacon {beacon.number}</p>
                <a
                  href={beacon.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-bold text-gray-900 hover:text-accent"
                >
                  {beacon.name}
                </a>
                <p className="text-gray-600 mt-1">{beacon.note}</p>
              </li>
            ))}
          </ul>
          <p>Follow along to meet each of them.</p>
          <p>If someone has lit your way too, maybe today is a good day to thank them.</p>
          <p>
            We published this post 18 November 2026, 12:16 Helsinki time: the moment Voyager 1 became the first human-made object to reach one light-day from Earth. It is the farthest beacon humanity has ever sent, carrying our music and greetings into the dark.
          </p>
          <p>
            With gratitude,
            <br />
            <strong>The AIBOW team</strong>
          </p>
          <p className="text-accent font-semibold">Music · Stories · Connection</p>
          <p className="flex flex-wrap gap-x-4 gap-y-2 text-base">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {link.label}
              </a>
            ))}
          </p>
        </div>
      </article>
    </>
  )
}
