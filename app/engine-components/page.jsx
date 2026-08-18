import Link from 'next/link'

const components = [
  { name: 'Cylinder Heads', price: '$150-400', count: '200+' },
  { name: 'Engine Blocks', price: '$300-800', count: '150+' },
  { name: 'Intake Manifolds', price: '$50-200', count: '300+' },
  { name: 'Exhaust Manifolds', price: '$75-250', count: '250+' },
  { name: 'Water Pumps', price: '$30-150', count: '400+' },
  { name: 'Alternators', price: '$50-250', count: '350+' },
  { name: 'Starters', price: '$40-180', count: '320+' },
  { name: 'Oil Pans', price: '$25-100', count: '280+' },
]

export default function EngineComponents() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Engine Components</h1>
          <p className="text-xl text-indigo-100">Individual engine parts and assemblies</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {components.map((comp, idx) => (
              <div key={idx} className="card p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{comp.name}</h3>
                <p className="text-gray-600 text-sm mb-2">In Stock: {comp.count}</p>
                <p className="text-2xl font-bold text-primary mb-6">{comp.price}</p>
                <Link href="/contact" className="btn-primary w-full text-center text-sm">Quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}