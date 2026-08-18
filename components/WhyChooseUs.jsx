export default function WhyChooseUs() {
  const features = [
    {
      icon: '✓',
      title: 'Quality Guaranteed',
      description: 'Every component is thoroughly tested and inspected before shipping'
    },
    {
      icon: '🚚',
      title: 'Fast Shipping',
      description: 'Nationwide delivery with competitive rates and tracking'
    },
    {
      icon: '💰',
      title: 'Best Prices',
      description: 'Competitive pricing without compromising on quality'
    },
    {
      icon: '🔧',
      title: 'Expert Support',
      description: 'Our technicians are ready to help you find the right part'
    },
    {
      icon: '📋',
      title: 'VIN Fitment',
      description: 'Get components that perfectly match your vehicle VIN'
    },
    {
      icon: '🛡️',
      title: 'Warranty Support',
      description: 'Backed by manufacturer warranties and customer guarantees'
    },
  ]

  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Why Choose Veltrex?</h2>
          <p className="section-subtitle">Trusted by thousands of mechanics and auto shops nationwide</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="card p-8 text-center">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
