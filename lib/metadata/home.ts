import type { Metadata } from 'next';
import { siteConfig } from './constants';

export const homeMetadata: Metadata = {
   title: 'Home',
   description:
      'Welcome to Atra Solutions. Discover our products, connect with users, and explore innovative solutions.',
   keywords: [
      'Atra Solutions',
      'products',
      'users',
      'platform',
      'solutions',
      'innovation',
   ],
   openGraph: {
      type: 'website',
      locale: 'en_US',
      url: `${siteConfig.url}/`,
      title: `Home | ${siteConfig.name}`,
      description:
         'Welcome to Atra Solutions. Discover our products, connect with users, and explore innovative solutions.',
      siteName: siteConfig.name,
   },
   twitter: {
      card: 'summary_large_image',
      title: `Home | ${siteConfig.name}`,
      description:
         'Welcome to Atra Solutions. Discover our products, connect with users, and explore innovative solutions.',
   },
   alternates: {
      canonical: `${siteConfig.url}/`,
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
