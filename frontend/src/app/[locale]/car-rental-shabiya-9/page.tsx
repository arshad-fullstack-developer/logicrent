import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Car Rental Shabiya 9 Musaffah | Rent A Car Shabiya 9 | Injaz Rent A Car',
  description: 'Car rentals in Musaffah Shabiya 9 with quick delivery and flexible daily, weekly, and monthly packages. Cheap car rental in Musaffah Shabiya 9. No-deposit options available.',
  keywords: [
    'car rental shabiya 9', 'rent a car shabiya 9', 'car rental musaffah shabiya 9', 'cheap car rental shabiya 9',
    'car rentals in shabiya 9', 'rent a car in shabiya 9', 'car rental near me shabiya 9', 'musaffah shabiya 9 car rental'
  ],
  openGraph: {
    title: 'Car Rental Shabiya 9 Musaffah | Rent A Car Shabiya 9 | Injaz Rent A Car',
    description: 'Car rentals in Musaffah Shabiya 9 with quick delivery and flexible daily, weekly, and monthly packages. Cheap car rental in Musaffah Shabiya 9.',
    url: 'https://injazrent.ae/car-rental-shabiya-9',
    type: 'website',
  },
  alternates: {
    canonical: '/car-rental-shabiya-9',
  },
}

export default function CarRentalShabiya9() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Car Rental Shabiya 9 Musaffah - Injaz Rent A Car
      </h1>
      
      <div className="prose max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Car Rentals in Shabiya 9</h2>
          <p className="text-lg mb-4">
            Staying in Shabiya 9? Injaz provides car rentals in Musaffah Shabiya with quick delivery and flexible daily, weekly, and monthly packages. Many residents search "cheap car rental in Musaffah Shabiya 9" or "car rentals in Shabiya near me"—we answer with budget-friendly rates, reliable maintenance, and responsive customer care.
          </p>
          <p className="text-lg mb-4">
            Our no-deposit and low-budget plans are ideal for students, professionals, and families who want rent a car in Shabiya without hassle. Pick an economy or compact for errands, a sedan for comfort, or an SUV for family trips—then extend easily if you decide to stay longer.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Why Choose Injaz for Shabiya 9?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Quick Delivery</h3>
              <p>Fast car delivery to Shabiya 9 with flexible pickup times</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">No Deposit Options</h3>
              <p>Low-budget plans with zero deposit requirements</p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Flexible Terms</h3>
              <p>Daily, weekly, and monthly packages to suit your needs</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Reliable Service</h3>
              <p>Well-maintained vehicles with 24/7 customer support</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Contact Injaz Rent A Car Shabiya 9</h2>
          <p className="text-lg mb-4">
            Ready to book your car rental in Shabiya 9? Contact us today for the best rates and service:
          </p>
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-lg"><strong>Phone:</strong> +971 50 237 8558</p>
            <p className="text-lg"><strong>Email:</strong> info@injazrent.ae</p>
            <p className="text-lg"><strong>Service Area:</strong> Shabiya 9, Musaffah, Abu Dhabi</p>
            <p className="text-lg"><strong>Operating Hours:</strong> 24/7 Service Available</p>
          </div>
        </section>
      </div>
    </div>
  )
}
