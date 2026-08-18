'use client'

import { useState } from 'react'

const faqs = [
  {
    question: 'How do I request a quote?',
    answer: 'You can request a quote by visiting our contact page, calling us at 1-800-555-PARTS, or emailing info@veltrex.com. Provide your vehicle VIN and the part you need for the fastest response.'
  },
  {
    question: 'Do you offer warranties on used parts?',
    answer: 'Yes! All our used OEM parts come with a 30-day money-back guarantee and manufacturer warranty coverage. We stand behind the quality of every part we sell.'
  },
  {
    question: 'How long does shipping take?',
    answer: 'Most orders ship within 24-48 hours. Delivery typically takes 3-5 business days depending on your location. We offer free shipping on orders over $500.'
  },
  {
    question: 'Can you find parts for any vehicle?',
    answer: 'We carry parts for most major makes and models, including Toyota, Honda, Ford, Chevrolet, Nissan, BMW, Mercedes, and more. If we don\'t have it in stock, we can often locate it for you.'
  },
  {
    question: 'What makes used OEM parts better than aftermarket?',
    answer: 'Original Equipment Manufacturer (OEM) parts are made to the original specifications of your vehicle. They provide better fit, performance, and longevity compared to cheaper aftermarket alternatives.'
  },
  {
    question: 'How do I verify part compatibility with my vehicle?',
    answer: 'Our team can verify compatibility using your Vehicle Identification Number (VIN). Simply provide your VIN when requesting a quote, and we\'ll ensure the part is perfect for your vehicle.'
  },
  {
    question: 'Do you offer bulk discounts?',
    answer: 'Yes! We offer competitive pricing for shops, repair facilities, and fleet operations. Contact our sales team for volume pricing.'
  },
  {
    question: 'Can I return or exchange a part?',
    answer: 'We have a 30-day return and exchange policy. Parts must be unused and in original packaging. See our return policy page for complete details.'
  },
]

export default function FAQ() {
  const [expanded, setExpanded] = useState(null)

  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-indigo-100">Find answers to common questions</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-3xl">
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="card">
                <button
                  onClick={() => setExpanded(expanded === idx ? null : idx)}
                  className="w-full px-8 py-6 text-left font-bold text-lg text-gray-900 hover:text-primary transition flex justify-between items-center"
                >
                  {faq.question}
                  <span className="text-2xl">{expanded === idx ? '−' : '+'}</span>
                </button>
                {expanded === idx && (
                  <div className="px-8 py-4 border-t border-gray-200 text-gray-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}