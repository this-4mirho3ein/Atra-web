import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/shared/container';

export default function NotFound() {
   return (
      <Container className="py-16">
         <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h1 className="text-4xl font-bold">Post Not Found</h1>
            <p className="text-muted-foreground">
               The post you&apos;re looking for doesn&apos;t exist or has been
               removed.
            </p>
            <Button asChild>
               <Link href="/products">Back to Products</Link>
            </Button>
         </div>
      </Container>
   );
}
