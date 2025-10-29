import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Luxury Car Rental Abu Dhabi | SUV Rental | Exotic Car Rental | Injaz Rent A Car',
  description: 'Luxury car rental Abu Dhabi with Mercedes, Nissan Patrol, and premium SUV options. Sports and exotic car rental for special occasions. Self-drive or with driver options available.',
  keywords: [
    'luxury car rental abu dhabi', 'suv rental abu dhabi', 'exotic car rental abu dhabi', 'sports car rental abu dhabi',
    'mercedes car rental abu dhabi', 'nissan patrol rental abu dhabi', 'luxury car rental cheap', 'suv rental near me',
    'premium car rental abu dhabi', 'luxury car hire abu dhabi', 'vip car rental abu dhabi'
  ],
  openGraph: {
    title: 'Luxury Car Rental Abu Dhabi | SUV Rental | Exotic Car Rental | Injaz Rent A Car',
    description: 'Luxury car rental Abu Dhabi with Mercedes, Nissan Patrol, and premium SUV options. Sports and exotic car rental for special occasions.',
    url: 'https://injazrent.ae/luxury-car-rental',
    type: 'website',
  },
  alternates: {
    canonical: '/luxury-car-rental',
  },
}

export default function LuxuryCarRental() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Luxury Car Rental Abu Dhabi | SUV Rental | Exotic Car Rental - Injaz Rent A Car
      </h1>
      
      <div className="prose max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Luxury, SUV & Specialty Vehicles</h2>
          <p className="text-lg mb-4">
            Looking for luxury car rental without the headache? Injaz offers Mercedes, Nissan Patrol, and premium SUV options alongside sports and exotic car rental for special occasions. If you've searched "luxury car rental Abu Dhabi cheap" or "SUV rental near me," we balance premium specs with smart pricing.
          </p>
          <p className="text-lg mb-4">
            Choose self-drive for weekend escapes or car rental with driver for VIP transfers and events. From elegant sedans to family-friendly SUVs and performance models, our fleet covers all styles with attentive servicing and flexible mileage options.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Luxury Fleet Options</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gold-50 p-6 rounded-lg border border-yellow-200">
              <h3 className="text-xl font-semibold mb-3">Mercedes Collection</h3>
              <p>Premium Mercedes sedans and SUVs for business and luxury travel</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Nissan Patrol</h3>
              <p>Robust and spacious SUVs perfect for family adventures</p>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Sports Cars</h3>
              <p>High-performance vehicles for special occasions and events</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Exotic Models</h3>
              <p>Rare and unique vehicles for unforgettable experiences</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Service Options</h2>
          <p className="text-lg mb-4">
            Choose your preferred luxury car rental experience:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Self-Drive Luxury</strong> - Complete freedom with premium vehicles</li>
            <li><strong>With Driver Service</strong> - Professional chauffeur for VIP transfers</li>
            <li><strong>Event Packages</strong> - Special rates for weddings and corporate events</li>
            <li><strong>Airport Transfers</strong> - Luxury airport pickup and drop-off</li>
            <li><strong>City Tours</strong> - Guided tours in comfort and style</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Why Choose Injaz for Luxury Rentals?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Smart Pricing</h3>
              <p>Premium vehicles at competitive rates</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Attentive Service</h3>
              <p>Dedicated support for luxury vehicle needs</p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Flexible Mileage</h3>
              <p>Unlimited mileage options on select plans</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Regular Servicing</h3>
              <p>Well-maintained luxury fleet with regular checks</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Contact Injaz Rent A Car</h2>
          <p className="text-lg mb-4">
            Ready to book your luxury car rental? Contact us today for the best rates and service:
          </p>
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-lg"><strong>Phone:</strong> +971 50 237 8558</p>
            <p className="text-lg"><strong>Email:</strong> info@injazrent.ae</p>
            <p className="text-lg"><strong>Service Areas:</strong> Abu Dhabi, Musaffah, Khalifa City, Yas Island</p>
            <p className="text-lg"><strong>Operating Hours:</strong> 24/7 Service Available</p>
          </div>
        </section>
      </div>
    </div>
  )
}
