import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  return [
    {
      url: 'https://saulgonzalez.pro/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...posts.map(p => ({
      url: `https://saulgonzalez.pro/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: 'https://saulgonzalez.pro',
      lastModified: new Date(),
      alternates: { languages: { es: 'https://saulgonzalez.pro', en: 'https://saulgonzalez.pro/en', 'x-default': 'https://saulgonzalez.pro' } },
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://saulgonzalez.pro/en',
      lastModified: new Date(),
      alternates: { languages: { es: 'https://saulgonzalez.pro', en: 'https://saulgonzalez.pro/en', 'x-default': 'https://saulgonzalez.pro' } },
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: 'https://saulgonzalez.pro/glosario',
      lastModified: new Date(),
      alternates: { languages: { es: 'https://saulgonzalez.pro/glosario', en: 'https://saulgonzalez.pro/en/glossary' } },
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://saulgonzalez.pro/en/glossary',
      lastModified: new Date(),
      alternates: { languages: { es: 'https://saulgonzalez.pro/glosario', en: 'https://saulgonzalez.pro/en/glossary' } },
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: 'https://saulgonzalez.pro/privacidad',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
