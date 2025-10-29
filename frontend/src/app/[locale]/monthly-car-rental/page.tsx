import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Monthly Car Rental Abu Dhabi | Long Term Car Rental | Injaz Rent A Car',
  description: 'Monthly car rental and long-term car rental with flexible extensions. Rent a car for AED 1500-1600 per month. No-deposit options available. Month-to-month car rental plans.',
  keywords: [
    'monthly car rental abu dhabi', 'long term car rental abu dhabi', 'monthly car rental musaffah', 'rent a car for aed 1500 per month',
    'rent a car for aed 1600 per month', 'month to month car rental', '1 month car rental', '3 month car rental', '6 month car rental',
    'cheap monthly car rental', 'no deposit monthly car rental', 'monthly car subscription'
  ],
  openGraph: {
    title: 'Monthly Car Rental Abu Dhabi | Long Term Car Rental | Injaz Rent A Car',
    description: 'Monthly car rental and long-term car rental with flexible extensions. Rent a car for AED 1500-1600 per month. No-deposit options available.',
    url: 'https://injazrent.ae/monthly-car-rental',
    type: 'website',
  },
  alternates: {
    canonical: '/monthly-car-rental',
  },
}

export default function MonthlyCarRental() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Monthly Car Rental Abu Dhabi | Long Term Car Rental - Injaz Rent A Car
      </h1>
      
      <div className="prose max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Monthly & Long-Term Car Rentals</h2>
          <p className="text-lg mb-4">
            Injaz specializes in monthly car rental and long-term car rental with flexible extensions. If you're comparing month-to-month car rental, 1 month car rental, or 3–6 month plans, we offer affordable and low-budget packages many residents search for—often including no-deposit options. Ask about popular value points like "rent a car for AED 1500 per month" or AED 1600 per month on selected models (subject to availability).
          </p>
          <p className="text-lg mb-4">
            For work contracts, relocations, or extended stays, our monthly car rental Abu Dhabi / Musaffah plans beat short-term pricing and include scheduled maintenance. Renew online, switch vehicles when needed, and keep your costs predictable.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Monthly Rental Benefits</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Cost Savings</h3>
              <p>Better rates compared to daily or weekly rentals</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">No Deposit Options</h3>
              <p>Flexible payment plans with zero deposit requirements</p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Scheduled Maintenance</h3>
              <p>Regular servicing included in long-term plans</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Flexible Extensions</h3>
              <p>Easy month-to-month renewals and vehicle switches</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Popular Monthly Plans</h2>
          <p className="text-lg mb-4">
            Choose from our flexible monthly car rental options:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>1 Month Car Rental</strong> - Perfect for short-term stays and trials</li>
            <li><strong>3 Month Car Rental</strong> - Ideal for work contracts and extended visits</li>
            <li><strong>6 Month Car Rental</strong> - Great for long-term assignments</li>
            <li><strong>Month-to-Month</strong> - Flexible renewals with easy termination</li>
            <li><strong>Car Subscription</strong> - Ultimate flexibility with vehicle swaps</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Pricing Examples</h2>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-lg mb-2"><strong>Starting from:</strong></p>
            <p className="text-lg mb-2">• Economy cars: AED 1500 per month (subject to availability)</p>
            <p className="text-lg mb-2">• Sedans: AED 1600 per month (subject to availability)</p>
            <p className="text-lg mb-2">• SUVs: Contact for pricing</p>
            <p className="text-lg mb-2">• Luxury vehicles: Contact for pricing</p>
            <p className="text-sm text-gray-600 mt-4">*Prices subject to availability and vehicle condition. Contact us for current rates.</p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Contact Injaz Rent A Car</h2>
          <p className="text-lg mb-4">
            Ready to book your monthly car rental? Contact us today for the best rates and service:
          </p>
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-lg"><strong>Phone:</strong> +971 50 237 8558</p>
            <p className="text-lg"><strong>Email:</strong> info@injazrent.ae</p>
            <p className="text-lg"><strong>Service Areas:</strong> Abu Dhabi, Musaffah, Shabiya, Khalifa City</p>
            <p className="text-lg"><strong>Operating Hours:</strong> 24/7 Service Available</p>
          </div>
        </section>
      </div>
    </div>
  )
}
