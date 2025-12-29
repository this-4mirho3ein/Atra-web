import { Suspense } from 'react';
import { PostsList } from '@/components/features/products/posts-list';
import { PostsListSkeleton } from '@/components/features/products/skeleton/posts-list-skeleton';
import { productsMetadata } from '@/lib/metadata';

type ProductsPageProps = {
   searchParams: Promise<{ page?: string }>;
};

export const metadata = productsMetadata;

export default function ProductsPage({ searchParams }: ProductsPageProps) {
   return (
      <main>
         <Suspense fallback={<PostsListSkeleton />}>
            <PostsList searchParams={searchParams} />
         </Suspense>
      </main>
   );
}
