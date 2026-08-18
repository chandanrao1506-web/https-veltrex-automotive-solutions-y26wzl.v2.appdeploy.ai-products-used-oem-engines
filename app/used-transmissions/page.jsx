import Link from 'next/link'

const transmissions = [
  { id: 1, title: 'Automatic 4-Speed Transmission', type: 'Automatic', price: '$300-500', mileage: '100K-180K miles' },
  { id: 2, title: 'Automatic 5-Speed Transmission', type: 'Automatic', price: '$350-600', mileage: '90K-170K miles' },
  { id: 3, title: 'Automatic 6-Speed Transmission', type: 'Automatic', price: '$400-700', mileage: '85K-160K miles' },
  { id: 4, title: 'Automatic 8-Speed Transmission', type: 'Automatic', price: '$500-850', mileage: '95K-175K miles' },
  { id: 5, title: 'Manual 5-Speed Transmission', type: 'Manual', price: '$250-450', mileage: '110K-190K miles' },
  { id: 6, title: 'Manual 6-Speed Transmission', type: 'Manual', price: '$300-550', mileage: '100K-180K miles' },
  { id: 7, title: 'CVT Transmission', type: 'CVT', price: '$400-650', mileage: '85K-165K miles' },
  { id: 8, title: 'Torque Converter', type: 'Component', price: '$150-300', mileage: 'Varies' },
]

export default function UsedTransmissions() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Used Transmissions</h1>
          <p className="text-xl text-indigo-100">Automatic, manual, and CVT transmissions in stock</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {transmissions.map(trans => (
              <div key={trans.id} className="card p-6">
                <p className="text-sm text-primary font-semibold mb-2">{trans.type}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-4">{trans.title}</h3>
                <p className="text-gray-600 text-sm mb-2">Mileage: {trans.mileage}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary">{trans.price}</span>
                  <Link href="/contact" className="btn-primary text-sm">Quote</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}