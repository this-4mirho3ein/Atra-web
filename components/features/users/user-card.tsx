import Link from 'next/link';
import {
   Card,
   CardContent,
   CardFooter,
   CardHeader,
   CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { User } from '@/types';
import { cn } from '@/lib/utils';
import { Mail, Phone, Globe, MapPin, Building2 } from 'lucide-react';

type UserCardProps = {
   user: User;
   className?: string;
};

export function UserCard({ user, className }: UserCardProps) {
   return (
      <Card
         className={cn(
            'flex h-full flex-col transition-shadow hover:shadow-md',
            className
         )}
      >
         <CardHeader className="shrink-0">
            <CardTitle className="text-lg">{user.name}</CardTitle>
            <p className="text-sm text-muted-foreground">@{user.username}</p>
         </CardHeader>

         <CardContent className="flex-1 space-y-3">
            <div className="flex items-start gap-2 text-sm">
               <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
               <span className="break-all text-muted-foreground">
                  {user.email}
               </span>
            </div>

            <div className="flex items-start gap-2 text-sm">
               <Phone className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
               <span className="text-muted-foreground">{user.phone}</span>
            </div>

            <div className="flex items-start gap-2 text-sm">
               <Globe className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
               <span className="text-muted-foreground">{user.website}</span>
            </div>

            <div className="flex items-start gap-2 text-sm">
               <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
               <div className="text-muted-foreground">
                  <p className="line-clamp-1">
                     {user.address.street}, {user.address.suite}
                  </p>
                  <p className="line-clamp-1">
                     {user.address.city}, {user.address.zipcode}
                  </p>
               </div>
            </div>

            <div className="flex items-start gap-2 text-sm">
               <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
               <div className="text-muted-foreground">
                  <p className="font-medium">{user.company.name}</p>
                  <p className="line-clamp-1 text-xs">
                     {user.company.catchPhrase}
                  </p>
               </div>
            </div>
         </CardContent>

         <CardFooter className="shrink-0 flex-col gap-4 border-t pt-4">
            <Button
               asChild
               variant="default"
               className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
               <Link href={`/users/${user.id}`}>View Details</Link>
            </Button>
         </CardFooter>
      </Card>
   );
}
