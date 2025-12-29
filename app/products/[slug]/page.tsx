import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PostDetailsWrapper } from '@/components/features/products/posts-details/post-details-wrapper';
import { PostDetailsSkeleton } from '@/components/features/products/posts-details/post-details-skeleton';
import { generatePostDetailsPageMetadata } from '@/lib/metadata/post-details-page';

type PostDetailsPageProps = {
   params: Promise<{ slug: string }>;
};

export async function generateMetadata({
   params,
}: PostDetailsPageProps): Promise<Metadata> {
   return generatePostDetailsPageMetadata({ params });
}

export default function PostDetailsPage({ params }: PostDetailsPageProps) {
   return (
      <main>
         <Suspense fallback={<PostDetailsSkeleton />}>
            <PostDetailsWrapper params={params} />
         </Suspense>
      </main>
   );
}
