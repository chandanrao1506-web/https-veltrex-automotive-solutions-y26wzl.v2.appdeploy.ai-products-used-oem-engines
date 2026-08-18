import Link from 'next/link'

const products = [
  {
    id: 1,
    title: 'Used Engines',
    description: 'Complete used engines from major manufacturers. All tested and certified.',
    image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400&h=300&fit=crop',
    link: '/used-engines',
    count: '500+'
  },
  {
    id: 2,
    title: 'Used Transmissions',
    description: 'High-quality automatic and manual transmissions with warranty.',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop',
    link: '/used-transmissions',
    count: '300+'
  },
  {
    id: 3,
    title: 'Engine Components',
    description: 'Cylinder heads, blocks, and other critical engine parts.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop',
    link: '/engine-components',
    count: '1000+'
  },
  {
    id: 4,
    title: 'Transmission Parts',
    description: 'Torque converters, transmissions, and related components.',
    image: 'https://images.unsplash.com/photo-1581092161562-40038d87dbe4?w=400&h=300&fit=crop',
    link: '/transmission-parts',
    count: '750+'
  },
]

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Inventory</h2>
          <p className="section-subtitle">Thousands of quality used OEM parts in stock</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <Link href={product.link} key={product.id}>
              <div className="card overflow-hidden cursor-pointer h-full">
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <img 
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-110 transition duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.count}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <span className="text-primary font-semibold hover:text-primary-dark">View More →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
