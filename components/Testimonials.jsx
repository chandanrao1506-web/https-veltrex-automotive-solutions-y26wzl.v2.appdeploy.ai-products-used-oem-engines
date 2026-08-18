export default function Testimonials() {
  const testimonials = [
    {
      name: 'John Martinez',
      role: 'Auto Repair Shop Owner',
      text: 'Veltrex has been our go-to supplier for 3 years. Their quality and reliability are unmatched.',
      rating: 5
    },
    {
      name: 'Sarah Thompson',
      role: 'Mechanic',
      text: 'Fast shipping, great prices, and excellent customer service. Highly recommended!',
      rating: 5
    },
    {
      name: 'Mike Rodriguez',
      role: 'Fleet Manager',
      text: 'We trust Veltrex for all our fleet replacement parts. Professional and dependable.',
      rating: 5
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Customer Testimonials</h2>
          <p className="section-subtitle">See what our satisfied customers have to say</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="card p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
