'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vin: '',
    partNeeded: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! We will contact you soon.')
    setFormData({ name: '', email: '', phone: '', vin: '', partNeeded: '', message: '' })
  }

  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Get a Quote</h1>
          <p className="text-xl text-indigo-100">Contact our team for fast, accurate quotes</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl">
            <div>
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Phone</h3>
                  <p className="text-gray-600">+1 (800) 555-PARTS</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
                  <p className="text-gray-600">info@veltrex.com</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Hours</h3>
                  <p className="text-gray-600">Monday - Friday: 8AM - 6PM EST</p>
                  <p className="text-gray-600">Saturday: 9AM - 4PM EST</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="card p-8">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary"
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                placeholder="Vehicle VIN (Optional)"
                value={formData.vin}
                onChange={(e) => setFormData({...formData, vin: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                placeholder="Part Needed"
                required
                value={formData.partNeeded}
                onChange={(e) => setFormData({...formData, partNeeded: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-primary"
              />
              <textarea
                placeholder="Additional Details"
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:border-primary"
              />
              <button type="submit" className="btn-primary w-full font-bold py-3">Send Quote Request</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}