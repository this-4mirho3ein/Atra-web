import type { Metadata } from 'next';
import { getPostById } from '@/services/products.service';
import { generatePostDetailsMetadata } from './post-details';

type PostDetailsPageMetadataProps = {
   params: Promise<{ slug: string }>;
};

export async function generatePostDetailsPageMetadata({
   params,
}: PostDetailsPageMetadataProps): Promise<Metadata> {
   try {
      const { slug } = await params;
      const post = await getPostById(slug);
      return generatePostDetailsMetadata(post);
   } catch {
      return {
         title: 'Post Not Found',
         description: 'The requested post could not be found',
      };
   }
}
