import { Suspense } from 'react';
import { PostsList } from '@/components/features/products/posts-list';
import { PostsListSkeleton } from '@/components/features/products/skeleton/posts-list-skeleton';
import { homeMetadata } from '@/lib/metadata';

type HomeProps = {
   searchParams: Promise<{ page?: string }>;
};

export const metadata = homeMetadata;

export default function Home({ searchParams }: HomeProps) {
   return (
      <main>
         <Suspense fallback={<PostsListSkeleton />}>
            <PostsList searchParams={searchParams} />
         </Suspense>
      </main>
   );
}
