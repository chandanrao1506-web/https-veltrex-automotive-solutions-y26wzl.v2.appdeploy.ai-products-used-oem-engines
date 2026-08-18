import Link from 'next/link'

export default function CallToAction() {
  return (
    <section className="gradient-primary text-white py-20">
      <div className="container-custom text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Find Your Part?</h2>
        <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
          Contact our team today for a free quote. We'll help you find the exact part you need with fast shipping and competitive pricing.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/contact" className="bg-white text-primary font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition">
            Get a Quote
          </Link>
          <Link href="/faq" className="border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-white hover:text-primary transition">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}
