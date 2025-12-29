import type { Metadata } from 'next';
import { siteConfig } from './constants';
import type { User } from '@/types';

export function generateUserDetailsMetadata(user: User): Metadata {
   const title = user.name;
   const description =
      `View profile of ${user.name} (${user.username}). ${user.company.name} - ${user.company.catchPhrase}`.slice(
         0,
         120
      );

   return {
      title,
      description,
      keywords: [
         'user',
         'profile',
         'contact',
         user.name,
         user.username,
         user.company.name,
         'Atra Solutions',
      ],
      openGraph: {
         type: 'profile',
         locale: 'en_US',
         url: `${siteConfig.url}/users/${user.id}`,
         title: `${title} | ${siteConfig.name}`,
         description,
         siteName: siteConfig.name,
      },
      twitter: {
         card: 'summary',
         title: `${title} | ${siteConfig.name}`,
         description,
      },
      alternates: {
         canonical: `${siteConfig.url}/users/${user.id}`,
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
}
