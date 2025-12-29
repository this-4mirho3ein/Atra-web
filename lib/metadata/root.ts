import type { Metadata } from 'next';
import { siteConfig } from './constants';

export const rootMetadata: Metadata = {
   metadataBase: new URL(siteConfig.url),
   title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
   },
   description: siteConfig.description,
   keywords: [
      'Atra Solutions',
      'technology solutions',
      'software development',
      'web development',
      'digital solutions',
   ],
   authors: [
      {
         name: siteConfig.name,
      },
   ],
   creator: siteConfig.name,
   openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteConfig.url,
      title: siteConfig.name,
      description: siteConfig.description,
      siteName: siteConfig.name,
   },
   twitter: {
      card: 'summary_large_image',
      title: siteConfig.name,
      description: siteConfig.description,
      creator: '@atrasolutions',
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
   icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
   },
   manifest: '/site.webmanifest',
};
