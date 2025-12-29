import { Suspense } from 'react';
import type { Metadata } from 'next';
import { UserDetailsWrapper } from '@/components/features/users/user-details/user-details-wrapper';
import { UserDetailsSkeleton } from '@/components/features/users/user-details/user-details-skeleton';
import { generateUserDetailsPageMetadata } from '@/lib/metadata/user-details-page';

type UserDetailsPageProps = {
   params: Promise<{ id: string }>;
};

export async function generateMetadata({
   params,
}: UserDetailsPageProps): Promise<Metadata> {
   return generateUserDetailsPageMetadata({ params });
}

export default function UserDetailsPage({ params }: UserDetailsPageProps) {
   return (
      <main>
         <Suspense fallback={<UserDetailsSkeleton />}>
            <UserDetailsWrapper params={params} />
         </Suspense>
      </main>
   );
}
