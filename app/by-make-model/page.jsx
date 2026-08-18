import Link from 'next/link'

const makeModels = [
  { make: 'Toyota', models: ['Camry', 'Corolla', 'RAV4', 'Truck', 'Highlander'], count: '150+' },
  { make: 'Honda', models: ['Civic', 'Accord', 'CR-V', 'Odyssey', 'Pilot'], count: '120+' },
  { make: 'Ford', models: ['F-150', 'Fusion', 'Escape', 'Expedition', 'Edge'], count: '140+' },
  { make: 'Chevrolet', models: ['Silverado', 'Malibu', 'Equinox', 'Tahoe', 'Suburban'], count: '130+' },
  { make: 'Nissan', models: ['Altima', 'Sentra', 'Rogue', 'Pathfinder', 'Titan'], count: '110+' },
  { make: 'BMW', models: ['3 Series', '5 Series', 'X3', 'X5', 'M Series'], count: '90+' },
  { make: 'Mercedes-Benz', models: ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE'], count: '85+' },
  { make: 'Dodge', models: ['Ram', 'Charger', 'Durango', 'Journey', 'Challenger'], count: '95+' },
]

export default function ByMakeModel() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Browse by Make & Model</h1>
          <p className="text-xl text-indigo-100">Find parts for your specific vehicle</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {makeModels.map((item, idx) => (
              <div key={idx} className="card p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">{item.make}</h3>
                <ul className="space-y-2 mb-6">
                  {item.models.map(model => (
                    <li key={model} className="text-gray-700">• {model}</li>
                  ))}
                </ul>
                <div className="border-t pt-4">
                  <p className="text-sm text-gray-600 mb-4">{item.count} parts in stock</p>
                  <Link href="/contact" className="btn-primary w-full text-center">Browse</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}