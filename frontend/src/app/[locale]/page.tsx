import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import LandingPage from "../user/landing_page/LandingPage";
import initTranslations from "../i18n";
import TranslationsProvider from "@/components/TranslationsProvider";

const i18nNamespaces = ["landingPage"];

export default async function Home({ params: { locale } }: any) {
  const { t, resources } = await initTranslations(locale, i18nNamespaces);
  return (
    <>
      <GoogleTagManager gtmId="GTM-KBG7S42T" />
      <TranslationsProvider
        namespaces={i18nNamespaces}
        locale={locale}
        resources={resources}
      >
        <LandingPage />
      </TranslationsProvider>
      <script
        async
        src="https://www.googletagmanager.com/gtag/js?id=GTM-KBG7S42T"
      ></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'AW-16457594733');
              `,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoRental",
            name: "Injaz Rent A Car",
            alternateName: ["Injaz Car Rental", "Injaz Car Hire UAE"],
            url: "https://injazrent.ae/",
            logo: "https://injazrent.ae/injaz%20white%20colour%20logo.png",
            description: "Cheapest rent a car in Musaffah Abu Dhabi. No deposit car rental, monthly car rental, luxury car rental starting from 30 AED/day. Near Dalma Mall, Shabiya, Industrial Area, Zayed Airport. Best car rental deals UAE.",
            slogan: "Best Car Rental in Musaffah Abu Dhabi",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Mohammed Bin Zayed City- ME10-C56",
              addressLocality: "Musaffah",
              addressRegion: "Abu Dhabi",
              postalCode: "44737",
              addressCountry: "United Arab Emirates",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "24.2992",
              longitude: "54.6973"
            },
            areaServed: [
              {
                "@type": "City",
                name: "Abu Dhabi"
              },
              {
                "@type": "City", 
                name: "Musaffah"
              },
              {
                "@type": "City",
                name: "Dubai"
              },
              {
                "@type": "City",
                name: "Khalifa City"
              },
              {
                "@type": "Place",
                name: "Yas Island"
              },
              {
                "@type": "Place",
                name: "Abu Dhabi Airport"
              },
              {
                "@type": "Place",
                name: "Zayed Airport"
              },
              {
                "@type": "Place",
                name: "Dalma Mall"
              },
              {
                "@type": "Place",
                name: "Industrial Area"
              },
              {
                "@type": "Place",
                name: "Shabiya"
              }
            ],
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+971502378558",
                contactType: "customer service",
                availableLanguage: ["English", "Arabic"]
              }
            ],
            priceRange: "30-500 AED",
            currenciesAccepted: "AED",
            paymentAccepted: ["Cash", "Credit Card", "Debit Card"],
            openingHours: "Mo-Su 00:00-23:59",
            serviceArea: {
              "@type": "GeoCircle",
              geoMidpoint: {
                "@type": "GeoCoordinates",
                latitude: "24.2992",
                longitude: "54.6973"
              },
              geoRadius: "50000"
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Car Rental Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Daily Car Rental",
                    description: "Cheapest daily car rental starting from 30 AED per day"
                  }
                },
                {
                  "@type": "Offer", 
                  itemOffered: {
                    "@type": "Service",
                    name: "Weekly Car Rental",
                    description: "Best weekly car rental deals in Musaffah Abu Dhabi"
                  }
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service", 
                    name: "Monthly Car Rental",
                    description: "Cheapest monthly car rental Musaffah - Long term car rental Abu Dhabi"
                  }
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "No Deposit Car Rental",
                    description: "Rent a car without deposit - Zero upfront payment required"
                  }
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Luxury Car Rental",
                    description: "Premium luxury car rental Musaffah and Abu Dhabi"
                  }
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Airport Car Rental",
                    description: "Car rental Abu Dhabi Airport and Zayed Airport"
                  }
                }
              ]
            },
            sameAs: [
              "https://www.facebook.com/people/INJAZ-RENT-A-CAR/61550608379423/",
              "https://twitter.com/",
              "https://www.linkedin.com/company/injaz-rent-a-car/",
              "https://www.instagram.com/injazrent/",
            ],
            keywords: "cheapest rent a car musaffah, no deposit car rental abu dhabi, rent a car without deposit, monthly car rental musaffah, cheap car rental abu dhabi, luxury car rental musaffah, car rental zayed airport, best car rental deals uae, injaz rent a car, injaz car rental"
          }),
        }}
      />
    </>
  );
}
