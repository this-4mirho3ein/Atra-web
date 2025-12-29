import type { User } from '@/types';

// #region Constants

const API_DOMAIN =
   process.env.API_DOMAIN || 'https://jsonplaceholder.typicode.com';

const REVALIDATE_TIME = 3600;

// #endregion

// #region Users - List Operations

export async function getUsers(): Promise<User[]> {
   try {
      const response = await fetch(`${API_DOMAIN}/users`, {
         next: { revalidate: REVALIDATE_TIME },
      });

      if (!response.ok) {
         throw new Error(`Failed to fetch users: ${response.statusText}`);
      }

      const users: User[] = await response.json();
      return users;
   } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
   }
}

// #endregion

// #region Users - Single User Operations

export async function getUserById(id: string | number): Promise<User> {
   try {
      const response = await fetch(`${API_DOMAIN}/users/${id}`, {
         next: { revalidate: REVALIDATE_TIME },
      });

      if (!response.ok) {
         if (response.status === 404) {
            throw new Error(`User with ID ${id} not found`);
         }
         throw new Error(`Failed to fetch user: ${response.statusText}`);
      }

      const user: User = await response.json();
      return user;
   } catch (error) {
      console.error(`Error fetching user ${id}:`, error);
      throw error;
   }
}

// #endregion
