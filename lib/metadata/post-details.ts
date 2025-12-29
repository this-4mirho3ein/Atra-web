import type { Metadata } from 'next';
import { siteConfig } from './constants';
import type { Post } from '@/types';

export function generatePostDetailsMetadata(post: Post): Metadata {
   const title = post.title;
   const description = post.body.slice(0, 120).replace(/\n/g, ' ');

   return {
      title,
      description,
      keywords: ['post', 'article', 'details', post.title, 'Atra Solutions'],
      openGraph: {
         type: 'article',
         locale: 'en_US',
         url: `${siteConfig.url}/${post.id}`,
         title: `${title} | ${siteConfig.name}`,
         description,
         siteName: siteConfig.name,
      },
      twitter: {
         card: 'summary_large_image',
         title: `${title} | ${siteConfig.name}`,
         description,
      },
      alternates: {
         canonical: `${siteConfig.url}/${post.id}`,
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
