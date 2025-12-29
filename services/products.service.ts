import type { Post } from '@/types';

// #region Constants

const API_DOMAIN =
   process.env.API_DOMAIN || 'https://jsonplaceholder.typicode.com';

const REVALIDATE_TIME = 3600;

// #endregion

// #region Posts - List Operations

export async function getPosts(): Promise<Post[]> {
   try {
      const response = await fetch(`${API_DOMAIN}/posts`, {
         next: { revalidate: REVALIDATE_TIME },
      });

      if (!response.ok) {
         throw new Error(`Failed to fetch posts: ${response.statusText}`);
      }

      const posts: Post[] = await response.json();
      return posts;
   } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
   }
}

export async function getPaginatedPosts(
   skip: number,
   take: number
): Promise<{ posts: Post[]; total: number }> {
   const allPosts = await getPosts();
   const total = allPosts.length;
   const posts = allPosts.slice(skip, skip + take);

   return { posts, total };
}

// #endregion

// #region Posts - Single Post Operations

export async function getPostById(id: string | number): Promise<Post> {
   try {
      const response = await fetch(`${API_DOMAIN}/posts/${id}`, {
         next: { revalidate: REVALIDATE_TIME },
      });

      if (!response.ok) {
         if (response.status === 404) {
            throw new Error(`Post with ID ${id} not found`);
         }
         throw new Error(`Failed to fetch post: ${response.statusText}`);
      }

      const post: Post = await response.json();
      return post;
   } catch (error) {
      console.error(`Error fetching post ${id}:`, error);
      throw error;
   }
}

// #endregion
