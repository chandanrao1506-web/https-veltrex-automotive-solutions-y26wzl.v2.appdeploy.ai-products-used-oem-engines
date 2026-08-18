import Link from 'next/link'

const engineTypes = [
  { type: '4-Cylinder', displacement: '1.5L - 2.5L', applications: 'Compact cars, sedans', parts: '300+' },
  { type: '6-Cylinder', displacement: '2.5L - 3.5L', applications: 'Mid-size sedans, SUVs', parts: '280+' },
  { type: 'V8', displacement: '5.0L - 6.2L', applications: 'Trucks, performance cars', parts: '200+' },
  { type: 'V10', displacement: '6.0L+', applications: 'High-performance vehicles', parts: '50+' },
  { type: 'Diesel 4-Cylinder', displacement: '2.0L - 2.8L', applications: 'Compact trucks, vans', parts: '150+' },
  { type: 'Diesel 6-Cylinder', displacement: '6.0L - 7.3L', applications: 'Heavy trucks', parts: '200+' },
  { type: 'Turbocharged', displacement: 'Various', applications: 'Performance and efficiency', parts: '180+' },
  { type: 'Hybrid', displacement: 'Various', applications: 'Eco-friendly vehicles', parts: '120+' },
]

export default function ByEngineType() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Browse by Engine Type</h1>
          <p className="text-xl text-indigo-100">Find the right engine for your needs</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {engineTypes.map((engine, idx) => (
              <div key={idx} className="card p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">{engine.type}</h3>
                <div className="space-y-3 mb-6 text-sm text-gray-700">
                  <p><strong>Displacement:</strong> {engine.displacement}</p>
                  <p><strong>Applications:</strong> {engine.applications}</p>
                  <p><strong>In Stock:</strong> {engine.parts}</p>
                </div>
                <Link href="/contact" className="btn-primary w-full text-center">Request Quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}