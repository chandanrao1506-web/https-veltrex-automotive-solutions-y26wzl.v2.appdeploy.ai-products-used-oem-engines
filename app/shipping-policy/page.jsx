export default function ShippingPolicy() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl font-bold">Shipping Policy</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold mb-6 mt-8">Shipping Policy for Veltrex Automotive Solutions</h2>
          <p className="text-gray-700 mb-6">Last Updated: March 2024</p>

          <h3 className="text-2xl font-bold mb-4 mt-8">Processing Times</h3>
          <p className="text-gray-700 mb-4">All orders are processed within 24-48 hours of receipt. During business days (Monday-Friday), most orders ship the same day if received before 2 PM EST.</p>

          <h3 className="text-2xl font-bold mb-4 mt-8">Shipping Methods</h3>
          <p className="text-gray-700 mb-4">We offer the following shipping options:</p>
          <ul className="text-gray-700 mb-4 space-y-2 ml-6">
            <li>• Standard Shipping: 5-7 business days</li>
            <li>• Express Shipping: 2-3 business days</li>
            <li>• Overnight Shipping: Next business day</li>
          </ul>

          <h3 className="text-2xl font-bold mb-4 mt-8">Shipping Costs</h3>
          <p className="text-gray-700 mb-4">Shipping costs are calculated based on package weight and destination. Free shipping is offered on orders over $500.</p>

          <h3 className="text-2xl font-bold mb-4 mt-8">Tracking</h3>
          <p className="text-gray-700 mb-4">All shipments include tracking numbers. You will receive an email with tracking information once your order ships.</p>

          <h3 className="text-2xl font-bold mb-4 mt-8">Damaged or Lost Shipments</h3>
          <p className="text-gray-700 mb-4">If your shipment arrives damaged or is lost, please contact us immediately with photos and tracking information. We will work with the carrier to file a claim and ensure you receive a replacement or refund.</p>

          <h3 className="text-2xl font-bold mb-4 mt-8">International Shipping</h3>
          <p className="text-gray-700 mb-4">Currently, we only ship within the United States. International orders are not available at this time.</p>
        </div>
      </section>
    </>
  )
}