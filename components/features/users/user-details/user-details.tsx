import { Container } from '@/components/shared/container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
   ArrowLeft,
   Mail,
   Phone,
   Globe,
   MapPin,
   Building2,
   User as UserIcon,
} from 'lucide-react';
import type { User } from '@/types';

type UserDetailsProps = {
   user: User;
};

export function UserDetails({ user }: UserDetailsProps) {
   return (
      <Container className="py-8">
         <div className="space-y-6">
            <Button asChild variant="outline">
               <Link href="/users">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Users
               </Link>
            </Button>

            <Card>
               <CardHeader className="pb-6">
                  <div className="flex items-center gap-4">
                     <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <UserIcon className="h-8 w-8 text-primary" />
                     </div>
                     <div className="flex-1 min-w-0">
                        <CardTitle className="text-3xl font-bold">
                           {user.name}
                        </CardTitle>
                        <p className="mt-1.5 text-lg text-muted-foreground">
                           @{user.username}
                        </p>
                     </div>
                  </div>
               </CardHeader>

               <CardContent className="space-y-8">
                  {/* Contact Information */}
                  <section className="space-y-4">
                     <h2 className="text-xl font-semibold tracking-tight">
                        Contact Information
                     </h2>
                     <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="flex items-start gap-3">
                           <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                              <Mail className="h-5 w-5 text-muted-foreground" />
                           </div>
                           <div className="min-w-0 flex-1 space-y-1">
                              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                 Email
                              </p>
                              <a
                                 href={`mailto:${user.email}`}
                                 className="block text-sm text-foreground hover:text-primary transition-colors break-all"
                              >
                                 {user.email}
                              </a>
                           </div>
                        </div>

                        <div className="flex items-start gap-3">
                           <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                              <Phone className="h-5 w-5 text-muted-foreground" />
                           </div>
                           <div className="min-w-0 flex-1 space-y-1">
                              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                 Phone
                              </p>
                              <a
                                 href={`tel:${user.phone}`}
                                 className="block text-sm text-foreground hover:text-primary transition-colors"
                              >
                                 {user.phone}
                              </a>
                           </div>
                        </div>

                        <div className="flex items-start gap-3">
                           <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                              <Globe className="h-5 w-5 text-muted-foreground" />
                           </div>
                           <div className="min-w-0 flex-1 space-y-1">
                              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                 Website
                              </p>
                              <a
                                 href={`https://${user.website}`}
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 className="block text-sm text-foreground hover:text-primary transition-colors"
                              >
                                 {user.website}
                              </a>
                           </div>
                        </div>
                     </div>
                  </section>

                  <div className="border-t" />

                  {/* Address */}
                  <section className="space-y-4">
                     <h2 className="text-xl font-semibold tracking-tight">
                        Address
                     </h2>
                     <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                           <MapPin className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1.5">
                           <p className="text-sm font-medium text-foreground">
                              {user.address.street}
                           </p>
                           <p className="text-sm text-muted-foreground">
                              {user.address.suite}
                           </p>
                           <p className="text-sm text-muted-foreground">
                              {user.address.city}, {user.address.zipcode}
                           </p>
                           <p className="pt-1 text-xs text-muted-foreground">
                              Coordinates: {user.address.geo.lat},{' '}
                              {user.address.geo.lng}
                           </p>
                        </div>
                     </div>
                  </section>

                  <div className="border-t" />

                  {/* Company */}
                  <section className="space-y-4">
                     <h2 className="text-xl font-semibold tracking-tight">
                        Company
                     </h2>
                     <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                           <Building2 className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-2">
                           <p className="text-sm font-medium text-foreground">
                              {user.company.name}
                           </p>
                           <p className="text-sm italic text-muted-foreground">
                              {user.company.catchPhrase}
                           </p>
                           <p className="text-sm text-muted-foreground">
                              {user.company.bs}
                           </p>
                        </div>
                     </div>
                  </section>
               </CardContent>
            </Card>
         </div>
      </Container>
   );
}
