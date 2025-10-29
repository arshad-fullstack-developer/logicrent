import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Car Rental Zayed International Airport Abu Dhabi | Airport Car Rental | Injaz Rent A Car',
  description: 'Car rental Abu Dhabi airport with quick pickup on arrival. Rent a car Zayed Airport, airport car rental, cheap airport car rentals Abu Dhabi. Daily, weekly, monthly options available.',
  keywords: [
    'car rental abu dhabi airport', 'rent a car zayed airport', 'airport car rental abu dhabi', 'cheap airport car rentals abu dhabi',
    'zayed international airport car rental', 'airport car hire abu dhabi', 'car rental delivery airport', 'airport pickup car rental'
  ],
  openGraph: {
    title: 'Car Rental Zayed International Airport Abu Dhabi | Airport Car Rental | Injaz Rent A Car',
    description: 'Car rental Abu Dhabi airport with quick pickup on arrival. Rent a car Zayed Airport, airport car rental, cheap airport car rentals Abu Dhabi.',
    url: 'https://injazrent.ae/car-rental-zayed-airport',
    type: 'website',
  },
  alternates: {
    canonical: '/car-rental-zayed-airport',
  },
}

export default function CarRentalZayedAirport() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Car Rental Zayed International Airport Abu Dhabi - Injaz Rent A Car
      </h1>
      
      <div className="prose max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Airport Car Rental Service</h2>
          <p className="text-lg mb-4">
            Landing at Zayed International Airport and need wheels right away? Book Injaz for car rental Abu Dhabi airport and pick up quickly on arrival. Many travelers search "rent a car Zayed Airport," "airport car rental," or "cheap airport car rentals Abu Dhabi"—we deliver competitive rates, reliable vehicles, and smooth paperwork.
          </p>
          <p className="text-lg mb-4">
            Whether it's a daily rent a car for a short stay or a monthly car rental for extended trips, Injaz has economy, sedan, SUV, and luxury options ready. Prefer a relaxed start? Choose car hire with driver from the airport and enjoy door-to-door comfort.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Airport Car Rental Benefits</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Quick Pickup</h3>
              <p>Fast car pickup directly from Zayed International Airport</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Competitive Rates</h3>
              <p>Best airport car rental prices in Abu Dhabi</p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Smooth Process</h3>
              <p>Easy paperwork and quick vehicle handover</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">With Driver Option</h3>
              <p>Car hire with driver for comfortable airport transfers</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Fleet Options at Airport</h2>
          <p className="text-lg mb-4">
            Choose from our comprehensive fleet available at Zayed International Airport:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Economy Cars</strong> - Perfect for budget-conscious travelers</li>
            <li><strong>Sedans</strong> - Comfortable for business and leisure trips</li>
            <li><strong>SUVs</strong> - Spacious vehicles for families and groups</li>
            <li><strong>Luxury Vehicles</strong> - Premium options for special occasions</li>
            <li><strong>With Driver Service</strong> - Professional chauffeur service</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Contact Injaz Rent A Car Airport</h2>
          <p className="text-lg mb-4">
            Ready to book your airport car rental? Contact us today for the best rates and service:
          </p>
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-lg"><strong>Phone:</strong> +971 50 237 8558</p>
            <p className="text-lg"><strong>Email:</strong> info@injazrent.ae</p>
            <p className="text-lg"><strong>Airport Location:</strong> Zayed International Airport, Abu Dhabi</p>
            <p className="text-lg"><strong>Operating Hours:</strong> 24/7 Service Available</p>
          </div>
        </section>
      </div>
    </div>
  )
}
