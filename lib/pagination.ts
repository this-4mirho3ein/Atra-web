export const POSTS_PER_PAGE = 9;

export function getPaginationParams(searchParams: { page?: string }) {
   const page = Math.max(1, parseInt(searchParams.page || '1', 10));
   const skip = (page - 1) * POSTS_PER_PAGE;

   return {
      page,
      skip,
      take: POSTS_PER_PAGE,
   };
}

export function getTotalPages(totalItems: number): number {
   return Math.ceil(totalItems / POSTS_PER_PAGE);
}
