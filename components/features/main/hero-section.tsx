import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/shared/container';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
   return (
      <section className="border-b bg-gradient-to-b from-background to-muted/20 py-16 md:py-24">
         <Container>
            <div className="mx-auto max-w-3xl text-center">
               <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                  Welcome to Atra Solutions
               </h1>
               <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
                  Discover our products and explore our platform. We provide
                  innovative solutions to help you succeed.
               </p>
               <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <Button asChild size="lg">
                     <Link href="/products">
                        Explore Products
                        <ArrowRight className="ml-2 h-4 w-4" />
                     </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                     <Link href="/users">View Users</Link>
                  </Button>
               </div>
            </div>
         </Container>
      </section>
   );
}
