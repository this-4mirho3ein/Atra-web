import { Skeleton } from '@/components/ui/skeleton';
import { Container } from '@/components/shared/container';
import { UserCardSkeleton } from '@/components/features/users/skeleton/user-card-skeleton';

const USERS_PER_PAGE = 9;

export function UsersListSkeleton() {
   return (
      <Container className="py-8">
         <div className="space-y-6">
            <div className="flex items-center justify-between">
               <Skeleton className="h-9 w-32" />
               <Skeleton className="h-5 w-24" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
               {Array.from({ length: USERS_PER_PAGE }).map((_, i) => (
                  <UserCardSkeleton key={i} />
               ))}
            </div>
         </div>
      </Container>
   );
}
