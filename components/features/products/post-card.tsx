import Link from 'next/link';
import {
   Card,
   CardContent,
   CardFooter,
   CardHeader,
   CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Post } from '@/types';
import { cn } from '@/lib/utils';

type PostCardProps = {
   post: Post;
   className?: string;
};

export function PostCard({ post, className }: PostCardProps) {
   return (
      <Card
         className={cn(
            'flex h-full flex-col transition-shadow hover:shadow-md',
            className
         )}
      >
         <CardHeader className="shrink-0">
            <CardTitle className="line-clamp-2 text-lg">{post.title}</CardTitle>
         </CardHeader>

         <CardContent className="flex-1">
            <p className="line-clamp-3 text-sm text-muted-foreground">
               {post.body}
            </p>
         </CardContent>

         <CardFooter className="shrink-0 flex-col gap-4 border-t pt-4">
            <div className="flex w-full items-center justify-between gap-4 text-xs text-muted-foreground">
               <span>User ID: {post.userId}</span>
               <span>Post ID: {post.id}</span>
            </div>
            <Button
               asChild
               variant="default"
               className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
               <Link href={`/products/${post.id}`}>View Details</Link>
            </Button>
         </CardFooter>
      </Card>
   );
}
