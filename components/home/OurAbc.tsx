import Link from 'next/link'

const OurAbc = () => {
  return (
    <section className="py-20 md:py-32 px-4 bg-white border-y border-border">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img
          src="/our-abc/beacons.jpeg"
          alt="Meet our first Beacons"
          className="w-full rounded-xl shadow-sm"
        />
        <div>
          <p className="text-accent font-semibold mb-3">AIBOW Beacon Circle</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Our ABC</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Every journey begins with a few people who believe in it before anyone else does.
            Meet the AIBOW Beacon Circle, our thank-you to the people who helped us see a little further.
          </p>
          <Link
            href="/our-abc"
            className="inline-block bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold transition-all hover:-translate-y-0.5"
          >
            Read Our ABC
          </Link>
        </div>
      </div>
    </section>
  )
}

export default OurAbc
