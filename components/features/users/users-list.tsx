import { getUsers } from '@/services/users.service';
import { Container } from '@/components/shared/container';
import { UserCard } from '@/components/features/users/user-card';

export async function UsersList() {
   const users = await getUsers();

   return (
      <Container className="py-8">
         <div className="space-y-6">
            <div className="flex items-center justify-between">
               <h1 className="text-3xl font-bold">Users</h1>
               <span className="text-sm text-muted-foreground">
                  {users.length} {users.length === 1 ? 'user' : 'users'}
               </span>
            </div>

            {users.length === 0 ? (
               <div className="py-12 text-center">
                  <p className="text-muted-foreground">No users found.</p>
               </div>
            ) : (
               <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {users.map((user) => (
                     <UserCard key={user.id} user={user} />
                  ))}
               </div>
            )}
         </div>
      </Container>
   );
}
