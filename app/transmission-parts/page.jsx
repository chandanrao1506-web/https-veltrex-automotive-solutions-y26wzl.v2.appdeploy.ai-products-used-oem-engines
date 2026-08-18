import Link from 'next/link'

const transParts = [
  { name: 'Torque Converters', price: '$150-300', count: '180+' },
  { name: 'Transmission Pumps', price: '$100-250', count: '140+' },
  { name: 'Valve Bodies', price: '$75-200', count: '160+' },
  { name: 'Solenoids', price: '$30-100', count: '220+' },
  { name: 'Gasket Kits', price: '$40-120', count: '250+' },
  { name: 'Pan Kits', price: '$25-80', count: '200+' },
  { name: 'Shaft Assemblies', price: '$80-250', count: '130+' },
  { name: 'Bearings & Seals', price: '$15-100', count: '300+' },
]

export default function TransmissionParts() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Transmission Parts</h1>
          <p className="text-xl text-indigo-100">Quality replacement transmission components</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {transParts.map((part, idx) => (
              <div key={idx} className="card p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{part.name}</h3>
                <p className="text-gray-600 text-sm mb-2">In Stock: {part.count}</p>
                <p className="text-2xl font-bold text-primary mb-6">{part.price}</p>
                <Link href="/contact" className="btn-primary w-full text-center text-sm">Quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}