import Link from 'next/link'

export default function Hero() {
  return (
    <section className="gradient-primary text-white py-20 md:py-32">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Premium Used OEM Automotive Parts
            </h1>
            <p className="text-xl text-indigo-100 mb-8">
              Trust Veltrex for high-quality used engines, transmissions, and automotive components. Fast delivery, competitive pricing, and 100% satisfaction guaranteed.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/contact" className="bg-white text-primary font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition">
                Request Quote Today
              </Link>
              <Link href="/used-engines" className="border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-white hover:text-primary transition">
                Browse Inventory
              </Link>
            </div>
          </div>
          <div className="animate-fade-in">
            <div className="bg-white/10 rounded-lg overflow-hidden backdrop-blur-sm h-96">
              <img 
                src="https://images.unsplash.com/photo-1552527881-721bd8864764?w=800&h=600&fit=crop" 
                alt="Engine parts"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
