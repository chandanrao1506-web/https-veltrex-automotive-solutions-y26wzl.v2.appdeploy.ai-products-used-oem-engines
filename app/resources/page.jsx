import Link from 'next/link'

const articles = [
  { title: 'How to Identify Used Engine Quality', date: 'Mar 15, 2024', excerpt: 'Learn what to look for when purchasing used engines and how to avoid common pitfalls.' },
  { title: 'Understanding OEM vs Aftermarket Parts', date: 'Mar 10, 2024', excerpt: 'Comprehensive guide to the differences and why OEM parts are often the better choice.' },
  { title: 'VIN Decoding 101', date: 'Mar 5, 2024', excerpt: 'Everything you need to know about using your VIN to find compatible parts.' },
  { title: 'Transmission Maintenance Tips', date: 'Feb 28, 2024', excerpt: 'Essential maintenance guides to extend transmission lifespan and performance.' },
  { title: 'Engine Swap Guide for Mechanics', date: 'Feb 20, 2024', excerpt: 'Step-by-step guide for professionals installing used engines and transmissions.' },
  { title: 'Common Engine Problems and Solutions', date: 'Feb 15, 2024', excerpt: 'Diagnostic tips and solutions for the most common engine issues.' },
]

export default function Resources() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Resources & Blog</h1>
          <p className="text-xl text-indigo-100">Expert tips, guides, and industry insights</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <article key={idx} className="card p-8 hover:shadow-xl transition">
                <p className="text-sm text-primary font-semibold mb-2">{article.date}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{article.title}</h3>
                <p className="text-gray-600 mb-6">{article.excerpt}</p>
                <Link href="#" className="text-primary font-semibold hover:text-primary-dark transition">
                  Read More →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}