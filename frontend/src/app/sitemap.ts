import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
    const baseURL = 'https://injazrent.ae';
  return [
    {
      url: baseURL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: baseURL + '/user/membership',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Location-specific pages for better SEO
    {
      url: baseURL + '/user/landing_page/car_with_location?location=Musaffah',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?location=Abu%20Dhabi',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?location=Abu%20Dhabi%20Airport',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?location=Dalma%20Mall',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?location=Industrial%20Area',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    // Car category pages
    {
      url: baseURL + '/user/landing_page/car-with-category?category=ECONOMY',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: baseURL + '/user/landing_page/car-with-category?category=HATCHBACK',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: baseURL + '/user/landing_page/car-with-category?category=SUV',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: baseURL + '/user/landing_page/car-with-category?category=SEDAN',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: baseURL + '/user/landing_page/car-with-category?category=COMPACT',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: baseURL + '/user/landing_page/car-with-category?category=LUXURY',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: baseURL + '/user/landing_page/car-with-category?category=CROSSOVER',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Brand-specific pages
    {
      url: baseURL + '/user/landing_page/car_with_location?brand=KIA',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?brand=HYUNDAI',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?brand=NISSAN',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?brand=MITSUBISHI',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?brand=MAZDA',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?brand=TOYOTA',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?brand=MERCEDES',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    // Rental duration pages
    {
      url: baseURL + '/user/landing_page/car_with_location?duration=daily',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?duration=weekly',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/user/landing_page/car_with_location?duration=monthly',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    // SEO-optimized location pages
    {
      url: baseURL + '/car-rental-musaffah',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: baseURL + '/car-rental-abu-dhabi',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: baseURL + '/car-rental-dubai',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: baseURL + '/car-rental-khalifa-city',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/car-rental-yas-island',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    // Shabiya micro-area pages
    {
      url: baseURL + '/car-rental-shabiya-9',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/car-rental-shabiya-10',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/car-rental-shabiya-11',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    // Airport and specialty pages
    {
      url: baseURL + '/car-rental-zayed-airport',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/monthly-car-rental',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/luxury-car-rental',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Service-specific SEO pages
    {
      url: baseURL + '/no-deposit-car-rental',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: baseURL + '/cheapest-car-rental',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ]
}