import type { Metadata } from 'next';
import { siteConfig } from './constants';

export const productsMetadata: Metadata = {
   title: 'Products',
   description:
      'Browse our collection of products. Discover innovative solutions and explore our offerings.',
   keywords: [
      'products',
      'solutions',
      'offerings',
      'catalog',
      'Atra Solutions',
   ],
   openGraph: {
      type: 'website',
      locale: 'en_US',
      url: `${siteConfig.url}/products`,
      title: `Products | ${siteConfig.name}`,
      description:
         'Browse our collection of products. Discover innovative solutions and explore our offerings.',
      siteName: siteConfig.name,
   },
   twitter: {
      card: 'summary_large_image',
      title: `Products | ${siteConfig.name}`,
      description:
         'Browse our collection of products. Discover innovative solutions and explore our offerings.',
   },
   alternates: {
      canonical: `${siteConfig.url}/products`,
   },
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
};
