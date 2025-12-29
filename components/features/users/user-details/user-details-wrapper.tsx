import { notFound } from 'next/navigation';
import { getUserById } from '@/services/users.service';
import { UserDetails } from './user-details';

type UserDetailsWrapperProps = {
   params: Promise<{ id: string }>;
};

export async function UserDetailsWrapper({ params }: UserDetailsWrapperProps) {
   const { id } = await params;
   let user;
   try {
      user = await getUserById(id);
   } catch {
      notFound();
   }

   return <UserDetails user={user} />;
}
