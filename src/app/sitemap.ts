import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.littlebranchtheater.org'
  const lastModified = new Date()

  // Define all site routes with appropriate priorities and change frequencies
  const routes: Array<{
    url: string
    lastModified: Date
    changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
    priority: number
  }> = [
    // Homepage - Highest priority, updated weekly with current shows/news
    {
      url: `${baseUrl}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    
    // Main navigation pages - High priority
    {
      url: `${baseUrl}/who-we-are`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/productions`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/get-involved`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    
    // Productions
    {
      url: `${baseUrl}/productions/sanctuary-city`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/productions/honey-brown-eyes`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  return routes
}

// /beyond-the-lobby is left out: it is noindex and reached by QR code.
