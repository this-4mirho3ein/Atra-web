import { Suspense } from 'react';
import { UsersList } from '@/components/features/users/users-list';
import { UsersListSkeleton } from '@/components/features/users/skeleton/users-list-skeleton';
import { usersMetadata } from '@/lib/metadata';

export const metadata = usersMetadata;

export default function UsersPage() {
   return (
      <main>
         <Suspense fallback={<UsersListSkeleton />}>
            <UsersList />
         </Suspense>
      </main>
   );
}
