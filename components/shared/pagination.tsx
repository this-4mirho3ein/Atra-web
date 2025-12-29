'use client';

import Link from 'next/link';
import {
   Pagination as PaginationRoot,
   PaginationContent,
   PaginationEllipsis,
   PaginationItem,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import type { PostsPaginationProps } from '@/types';
import { usePagination } from '@/hooks/use-pagination';

export function Pagination({ currentPage, totalPages }: PostsPaginationProps) {
   const { pageNumbers, hasPreviousPage, hasNextPage, previousPage, nextPage } =
      usePagination({ currentPage, totalPages });

   if (totalPages <= 1) {
      return null;
   }

   return (
      <PaginationRoot>
         <PaginationContent>
            <PaginationItem>
               {hasPreviousPage && previousPage ? (
                  <Link
                     href={`/?page=${previousPage}`}
                     className={cn(
                        buttonVariants({ variant: 'ghost', size: 'default' }),
                        'gap-1 px-2.5 sm:pl-2.5'
                     )}
                     aria-label="Go to previous page"
                  >
                     <ChevronLeftIcon />
                     <span className="hidden sm:block">Previous</span>
                  </Link>
               ) : (
                  <span
                     className={cn(
                        buttonVariants({ variant: 'ghost', size: 'default' }),
                        'gap-1 px-2.5 sm:pl-2.5 pointer-events-none opacity-50'
                     )}
                     aria-disabled="true"
                     aria-label="Go to previous page"
                  >
                     <ChevronLeftIcon />
                     <span className="hidden sm:block">Previous</span>
                  </span>
               )}
            </PaginationItem>

            {pageNumbers.map((page, index) => {
               if (page === 'ellipsis') {
                  return (
                     <PaginationItem key={`ellipsis-${index}`}>
                        <PaginationEllipsis />
                     </PaginationItem>
                  );
               }

               const isActive = currentPage === page;

               return (
                  <PaginationItem key={page}>
                     <Link
                        href={`/?page=${page}`}
                        className={cn(
                           buttonVariants({
                              variant: isActive ? 'outline' : 'ghost',
                              size: 'icon',
                           })
                        )}
                        aria-current={isActive ? 'page' : undefined}
                     >
                        {page}
                     </Link>
                  </PaginationItem>
               );
            })}

            <PaginationItem>
               {hasNextPage && nextPage ? (
                  <Link
                     href={`/?page=${nextPage}`}
                     className={cn(
                        buttonVariants({ variant: 'ghost', size: 'default' }),
                        'gap-1 px-2.5 sm:pr-2.5'
                     )}
                     aria-label="Go to next page"
                  >
                     <span className="hidden sm:block">Next</span>
                     <ChevronRightIcon />
                  </Link>
               ) : (
                  <span
                     className={cn(
                        buttonVariants({ variant: 'ghost', size: 'default' }),
                        'gap-1 px-2.5 sm:pr-2.5 pointer-events-none opacity-50'
                     )}
                     aria-disabled="true"
                     aria-label="Go to next page"
                  >
                     <span className="hidden sm:block">Next</span>
                     <ChevronRightIcon />
                  </span>
               )}
            </PaginationItem>
         </PaginationContent>
      </PaginationRoot>
   );
}
