import Link from 'next/link'
import { useState } from 'react'

const engines = [
  { id: 1, title: 'Toyota 2.4L Naturally Aspirated', category: 'Toyota', price: '$450-650', mileage: '80K-150K miles', image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400&h=300&fit=crop' },
  { id: 2, title: 'Honda 1.8L VTEC Engine', category: 'Honda', price: '$350-550', mileage: '75K-140K miles', image: 'https://images.unsplash.com/photo-1581092158562-40038d87dbe4?w=400&h=300&fit=crop' },
  { id: 3, title: 'Ford 5.0L V8 Engine', category: 'Ford', price: '$800-1200', mileage: '100K-180K miles', image: 'https://images.unsplash.com/photo-1581092916550-e323be2ae537?w=400&h=300&fit=crop' },
  { id: 4, title: 'Chevrolet LS3 6.2L V8', category: 'Chevrolet', price: '$950-1400', mileage: '90K-170K miles', image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop' },
  { id: 5, title: 'Nissan 3.5L VQ Engine', category: 'Nissan', price: '$500-750', mileage: '85K-160K miles', image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop' },
  { id: 6, title: 'BMW 3.0L M54 Engine', category: 'BMW', price: '$600-900', mileage: '100K-175K miles', image: 'https://images.unsplash.com/photo-1581092161562-40038d87dbe4?w=400&h=300&fit=crop' },
  { id: 7, title: 'Mercedes-Benz 3.0L V6', category: 'Mercedes', price: '$700-1100', mileage: '95K-165K miles', image: 'https://images.unsplash.com/photo-1552527881-721bd8864764?w=400&h=300&fit=crop' },
  { id: 8, title: 'Dodge 5.7L Hemi V8', category: 'Dodge', price: '$850-1300', mileage: '110K-190K miles', image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop' },
]

export default function UsedEngines() {
  const [filter, setFilter] = useState('All')
  
  const filtered = filter === 'All' ? engines : engines.filter(e => e.category === filter)

  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Used Engines</h1>
          <p className="text-xl text-indigo-100">High-quality used OEM engines for all major makes and models</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Filter by Make:</h2>
            <div className="flex flex-wrap gap-3">
              {['All', 'Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan', 'BMW', 'Mercedes', 'Dodge'].map(make => (
                <button
                  key={make}
                  onClick={() => setFilter(make)}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${filter === make ? 'btn-primary' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                >
                  {make}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filtered.map(engine => (
              <div key={engine.id} className="card overflow-hidden">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img src={engine.image} alt={engine.title} className="w-full h-full object-cover hover:scale-110 transition duration-300" />
                </div>
                <div className="p-6">
                  <p className="text-sm text-primary font-semibold mb-2">{engine.category}</p>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{engine.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{engine.mileage}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-primary">{engine.price}</span>
                    <Link href="/contact" className="btn-primary text-sm">Quote</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}