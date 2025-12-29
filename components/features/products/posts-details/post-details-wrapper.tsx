import { notFound } from 'next/navigation';
import { getPostById } from '@/services/products.service';
import { PostDetails } from './post-details';

type PostDetailsWrapperProps = {
   params: Promise<{ slug: string }>;
};

export async function PostDetailsWrapper({ params }: PostDetailsWrapperProps) {
   const { slug } = await params;
   let post;
   try {
      post = await getPostById(slug);
   } catch {
      notFound();
   }

   return <PostDetails post={post} />;
}
