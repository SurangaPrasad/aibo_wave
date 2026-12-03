import { QRCodeSVG } from 'qrcode.react'

const JOIN_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSem9DhbIbDJ35fU-eBep92JBhc565bKsxYzQzHsyuJtD-kFBQ/viewform?usp=publish-editor'

const JoinFamily = () => {
  return (
    <section id="join-family" className="py-20 md:py-32 px-4 bg-lime-50 border-y border-border">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Join the AIBOW family</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Be part of a growing circle of artists, entrepreneurs, and communities across Europe and Asia.
            Fill in the form to join us, or scan the QR code with your phone.
          </p>
          <a
            href={JOIN_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold transition-all hover:-translate-y-0.5"
          >
            Join the AIBOW family
          </a>
        </div>

        <div className="flex flex-col items-center">
          <a
            href={JOIN_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join the AIBOW family form"
            className="bg-white p-5 rounded-xl shadow-sm border border-border"
          >
            <QRCodeSVG value={JOIN_FORM_URL} size={220} level="M" marginSize={0} />
          </a>
          <p className="text-sm text-gray-500 mt-4">Scan to join</p>
        </div>
      </div>
    </section>
  )
}

export default JoinFamily
