import type { Metadata } from 'next'
import {Inter} from 'next/font/google'
import "./globals.css"
import { GoogleTagManager } from '@next/third-parties/google'
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://injazrent.ae/'),
  title: 'Cheapest Rent A Car Musaffah | No Deposit Car Rental Abu Dhabi | Injaz Rent A Car',
  description: 'Cheapest rent a car in Musaffah Abu Dhabi from 30 AED/day. No deposit car rental, monthly car rental, luxury car rental. Near Zayed Airport, Dalma Mall, Shabiya. Best car rental deals UAE.',
  applicationName: 'Injaz Rent A Car',
  keywords: [
    // Primary brand keywords
    'injaz rent a car', 'injaz car rental', 'injaz rent a car musaffah', 'injaz rent a car abu dhabi', 
    'injaz car hire uae', 'injaz car rental near me', 'injaz monthly car rental',
    
    // Location-based keywords
    'rent a car musaffah', 'car rental musaffah', 'rent a car abu dhabi', 'car rental abu dhabi',
    'rent a car in musaffah', 'rent a car in shabiya', 'rent a car in shabiya10', 'rent a car in shabiya11', 'rent a car in shabiya9',
    'car rental in musaffah', 'car rental in shabiya', 'car rental in shabiya10', 'car rental in shabiya11', 'car rental in shabiya9',
    'rent a car mussafah', 'car rentals in mussafah', 'car rentals in mussafah shabia', 'car rentals in mussafah shabia10', 'car rentals in mussafah shabia11',
    'rent a car near musaffah', 'rent a car near me', 'car rental near me', 'rent a car near dalma mall',
    
    // Service type keywords
    'cheapest rent a car', 'cheapest rent a car in musaffah', 'cheapest monthly car rental', 'cheapest monthly car rental musaffah',
    'cheap car rental', 'cheap car rental musaffah', 'cheap car rental abu dhabi', 'cheap car rental in musaffah',
    'cheap monthly car rental', 'cheap monthly car rental musaffah', 'cheap monthly car rental abu dhabi',
    'best car rental', 'best car rental in musaffah', 'best car rental deals', 'best car rental company',
    
    // Deposit-related keywords
    'rent a car without deposit', 'no deposit car rental', 'no deposit car rental musaffah', 'no deposit car rental abu dhabi',
    'rent a car no deposit', 'car rental no deposit', 'car rental musaffah no deposit', 'car rental abu dhabi no deposit',
    'zero deposit rent a car', 'rent a car zero deposit', 'car rental without deposit',
    
    // Duration-based keywords
    'daily car rental', 'daily car rental musaffah', 'daily car rental abu dhabi', 'daily rent a car',
    'weekly car rental', 'weekly car rental musaffah', 'weekly car rental abu dhabi', 'weekly rent a car',
    'monthly car rental', 'monthly car rental musaffah', 'monthly car rental abu dhabi', 'monthly rent a car',
    'long term car rental', 'long term car rental musaffah', 'long term car rental abu dhabi', 'long term car rental in musaffah',
    '1 month car rental', '3 month car rental', '6 month car rental', 'month to month car rental',
    
    // Price-specific keywords
    'rent a car for aed 1500 per month', 'rent a car for aed 1600 per month', 'rent a car 30 aed per day',
    'cheapest way to rent a car', 'cheapest car rental deals', 'cheapest car rental site',
    
    // Vehicle type keywords
    'economy car rental', 'luxury car rental', 'luxury car rental musaffah', 'luxury car rental abu dhabi',
    'suv car rental', 'suv rental', 'sports car rental', 'exotic car rental', 'mercedes car rental',
    'rent nissan patrol', 'rent mercedes', 'rent mazda', 'rent toyota', 'rent kia car', 'rent yaris',
    
    // Location-specific keywords
    'car rental zayed airport', 'rent a car abu dhabi airport', 'car rental abu dhabi airport',
    'car rental near dalma mall', 'rent a car near dalma mall', 'car rental industrial area abu dhabi',
    'rent a car in khalifa city', 'rent a car in baniyas', 'rent a car in yas island', 'rent a car in mbz',
    'rent a car in old alfalah city', 'rent a car in alfalah city', 'rent a car in new alfalah city',
    
    // Service features
    'self drive car rental', 'car rental with driver', 'car hire self drive', 'car rental service',
    '24/7 car rental', 'car rental with insurance', 'unlimited mileage car rental',
    'car rental with free delivery', 'car rental online', 'rent a car online',
    
    // Comparison keywords
    'best place to rent a car', 'best car rental prices', 'best car rental rates', 'best car rental company',
    'cheapest place to rent a car', 'cheapest rental cars near me', 'cheapest rental car website',
    
    // Special offers
    'rent a car deals', 'car rental deals', 'discount car rental', 'cheap rental car deals',
    'rent a car for teacher', 'rent a car for companies', 'rent a car commercial',
    
    // General car rental terms
    'car hire', 'car rentals', 'rental cars', 'rental car hire', 'vehicle rental', 'vehicle rent',
    'car on rent', 'car on subscription', 'car subscription', 'car rental subscription',
    'rent car', 'rent car abu dhabi', 'rent car musaffah', 'rent car near me',
    
    // UAE specific
    'car rental uae', 'abu dhabi car rental', 'musaffah car hire', 'car hire abu dhabi',
    'rent a car uae', 'car rental in uae', 'best car rental in uae'
  ],
  authors: [{name: 'Injaz Rent A Car', url: 'https://injazrent.ae/'}],
  creator: 'Injaz Rent A Car',
  publisher: 'Injaz Rent A Car',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      'ar': '/ar',
    }
  },
  openGraph: {
    title: 'Cheapest Rent A Car Musaffah | No Deposit Car Rental Abu Dhabi | Injaz Rent A Car',
    description: 'Cheapest rent a car in Musaffah Abu Dhabi from 30 AED/day. No deposit car rental, monthly car rental, luxury car rental. Near Zayed Airport, Dalma Mall, Shabiya. Best car rental deals UAE.',
    url: 'https://injazrent.ae/',
    siteName: 'Injaz Rent A Car',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: 'https://injazrent.ae/injaz%20white%20colour%20logo.png',
        width: 1200,
        height: 630,
        alt: 'Cheapest Rent A Car Musaffah - No Deposit Car Rental Abu Dhabi - Injaz Rent A Car',
      },
    ],
  },
  twitter: {
    title: 'Cheapest Rent A Car Musaffah | No Deposit Car Rental Abu Dhabi | Injaz Rent A Car',
    description: 'Cheapest rent a car in Musaffah Abu Dhabi from 30 AED/day. No deposit car rental, monthly car rental, luxury car rental. Near Zayed Airport, Dalma Mall, Shabiya.',
    site: '@injazrent',
    card: 'summary_large_image',
    images: ['https://injazrent.ae/injaz%20white%20colour%20logo.png'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'Automotive',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
       <GoogleTagManager gtmId="GTM-KBG7S42T" />
      <body className={inter.className}>{children}</body>
    </html>
  )
}
