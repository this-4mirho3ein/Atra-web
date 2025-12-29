import type { Metadata } from 'next';
import { getUserById } from '@/services/users.service';
import { generateUserDetailsMetadata } from './user-details';

type UserDetailsPageMetadataProps = {
   params: Promise<{ id: string }>;
};

export async function generateUserDetailsPageMetadata({
   params,
}: UserDetailsPageMetadataProps): Promise<Metadata> {
   try {
      const { id } = await params;
      const user = await getUserById(id);
      return generateUserDetailsMetadata(user);
   } catch {
      return {
         title: 'User Not Found',
         description: 'The requested user could not be found',
      };
   }
}
