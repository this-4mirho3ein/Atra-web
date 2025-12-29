import { useMemo } from 'react';
import type { PageNumber } from '@/types/pagination';

type UsePaginationProps = {
   currentPage: number;
   totalPages: number;
   maxVisible?: number;
};

export function usePagination({
   currentPage,
   totalPages,
   maxVisible = 5,
}: UsePaginationProps) {
   const pageNumbers = useMemo<PageNumber[]>(() => {
      const pages: PageNumber[] = [];

      if (totalPages <= maxVisible) {
         // Show all pages if total pages is less than max visible
         for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
         }
      } else {
         // Always show first page
         pages.push(1);

         if (currentPage > 3) {
            pages.push('ellipsis');
         }

         // Show pages around current page
         const start = Math.max(2, currentPage - 1);
         const end = Math.min(totalPages - 1, currentPage + 1);

         for (let i = start; i <= end; i++) {
            if (i !== 1 && i !== totalPages) {
               pages.push(i);
            }
         }

         if (currentPage < totalPages - 2) {
            pages.push('ellipsis');
         }

         // Always show last page
         pages.push(totalPages);
      }

      return pages;
   }, [currentPage, totalPages, maxVisible]);

   const hasPreviousPage = currentPage > 1;
   const hasNextPage = currentPage < totalPages;
   const previousPage = hasPreviousPage ? currentPage - 1 : null;
   const nextPage = hasNextPage ? currentPage + 1 : null;

   return {
      pageNumbers,
      hasPreviousPage,
      hasNextPage,
      previousPage,
      nextPage,
   };
}
