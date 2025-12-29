import type { Metadata } from 'next';
import { siteConfig } from './constants';

export const usersMetadata: Metadata = {
   title: 'Users',
   description:
      'Browse our community of users. Connect with professionals and discover innovative solutions.',
   keywords: [
      'users',
      'community',
      'professionals',
      'network',
      'Atra Solutions',
   ],
   openGraph: {
      type: 'website',
      locale: 'en_US',
      url: `${siteConfig.url}/users`,
      title: `Users | ${siteConfig.name}`,
      description:
         'Browse our community of users. Connect with professionals and discover innovative solutions.',
      siteName: siteConfig.name,
   },
   twitter: {
      card: 'summary_large_image',
      title: `Users | ${siteConfig.name}`,
      description:
         'Browse our community of users. Connect with professionals and discover innovative solutions.',
   },
   alternates: {
      canonical: `${siteConfig.url}/users`,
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
