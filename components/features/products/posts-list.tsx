import { getPaginatedPosts } from '@/services/products.service';
import { Container } from '@/components/shared/container';
import { PostCard } from '@/components/features/products/post-card';
import { Pagination } from '@/components/shared/pagination';
import { getPaginationParams, getTotalPages } from '@/lib/pagination';

type PostsListProps = {
   searchParams: Promise<{ page?: string }>;
};

export async function PostsList({ searchParams }: PostsListProps) {
   const params = await searchParams;
   const { page, skip, take } = getPaginationParams(params);
   const { posts, total } = await getPaginatedPosts(skip, take);
   const totalPages = getTotalPages(total);

   return (
      <Container className="py-8">
         <div className="space-y-6">
            <div className="flex items-center justify-between">
               <h2 className="text-3xl font-bold">Posts</h2>
               <span className="text-sm text-muted-foreground">
                  Page {page} of {totalPages}
               </span>
            </div>

            {posts.length === 0 ? (
               <div className="py-12 text-center">
                  <p className="text-muted-foreground">No posts found.</p>
               </div>
            ) : (
               <>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                     {posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                     ))}
                  </div>

                  {totalPages > 1 && (
                     <Pagination currentPage={page} totalPages={totalPages} />
                  )}
               </>
            )}
         </div>
      </Container>
   );
}
