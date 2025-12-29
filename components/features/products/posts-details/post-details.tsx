import { Container } from '@/components/shared/container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Post } from '@/types';

type PostDetailsProps = {
   post: Post;
};

export function PostDetails({ post }: PostDetailsProps) {
   return (
      <Container className="py-8">
         <div className="space-y-6">
            <Button asChild variant="outline" className="mb-4">
               <Link href="/products">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Products
               </Link>
            </Button>

            <Card>
               <CardHeader>
                  <CardTitle className="text-3xl">{post.title}</CardTitle>
                  <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                     <span>User ID: {post.userId}</span>
                     <span>•</span>
                     <span>Post ID: {post.id}</span>
                  </div>
               </CardHeader>

               <CardContent>
                  <div className="prose prose-sm max-w-none dark:prose-invert">
                     <p className="whitespace-pre-line text-base leading-relaxed">
                        {post.body}
                     </p>
                  </div>
               </CardContent>
            </Card>
         </div>
      </Container>
   );
}
