export default function About() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">About Veltrex</h1>
          <p className="text-xl text-indigo-100">Leading supplier of quality used OEM automotive parts</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Founded in 2015, Veltrex Automotive Solutions has become a trusted name in the used OEM parts industry. We started with a simple mission: to provide mechanics and auto shops with affordable, high-quality automotive components without compromising on reliability.
          </p>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Over the past 9 years, we've built a reputation for excellence, integrity, and customer satisfaction. Our team of experienced technicians carefully inspects every component before it leaves our facility, ensuring that you receive only the best quality parts.
          </p>

          <h2 className="text-4xl font-bold mb-6 mt-12">Our Mission</h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            To provide the automotive industry with premium quality used OEM parts at competitive prices, backed by exceptional customer service and technical expertise.
          </p>

          <h2 className="text-4xl font-bold mb-6 mt-12">Why We're Different</h2>
          <ul className="text-gray-700 text-lg space-y-4">
            <li className="flex gap-4"><span className="text-primary text-2xl">✓</span> <span>Rigorous quality control on every part</span></li>
            <li className="flex gap-4"><span className="text-primary text-2xl">✓</span> <span>Expert technicians with decades of combined experience</span></li>
            <li className="flex gap-4"><span className="text-primary text-2xl">✓</span> <span>Fast, reliable nationwide shipping</span></li>
            <li className="flex gap-4"><span className="text-primary text-2xl">✓</span> <span>VIN-based fitment verification</span></li>
            <li className="flex gap-4"><span className="text-primary text-2xl">✓</span> <span>Competitive pricing with value guarantee</span></li>
            <li className="flex gap-4"><span className="text-primary text-2xl">✓</span> <span>24/7 customer support</span></li>
          </ul>
        </div>
      </section>
    </>
  )
}