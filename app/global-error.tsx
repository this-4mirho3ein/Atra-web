'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
   Card,
   CardContent,
   CardDescription,
   CardHeader,
   CardTitle,
} from '@/components/ui/card';
import { Container } from '@/components/shared/container';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

type GlobalErrorProps = {
   error: Error & { digest?: string };
   reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
   useEffect(() => {
      // Log error to error reporting service
      console.error('Global error:', error);
   }, [error]);

   return (
      <html lang="en">
         <body>
            <Container className="flex min-h-screen items-center justify-center py-16">
               <Card className="w-full max-w-md">
                  <CardHeader className="text-center">
                     <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10">
                        <AlertCircle className="size-6 text-destructive" />
                     </div>
                     <CardTitle className="text-2xl">
                        Something went wrong!
                     </CardTitle>
                     <CardDescription className="mt-2">
                        An unexpected error occurred. Please try again or return
                        to the home page.
                     </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     {error.digest && (
                        <div className="rounded-md bg-muted p-3 text-center">
                           <p className="text-xs font-mono text-muted-foreground">
                              Error ID: {error.digest}
                           </p>
                        </div>
                     )}
                     <div className="flex flex-col gap-2 sm:flex-row">
                        <Button
                           onClick={reset}
                           variant="default"
                           className="flex-1"
                        >
                           <RefreshCw className="mr-2 size-4" />
                           Try Again
                        </Button>
                        <Button asChild variant="outline" className="flex-1">
                           <Link href="/">
                              <Home className="mr-2 size-4" />
                              Go Home
                           </Link>
                        </Button>
                     </div>
                  </CardContent>
               </Card>
            </Container>
         </body>
      </html>
   );
}
