import { Container } from '@/components/shared/container';
import { Spinner } from '@/components/ui/spinner';

export default function Loading() {
   return (
      <Container className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-16">
         <div className="flex flex-col items-center gap-4">
            <Spinner className="size-8 text-primary" />
            <p className="text-sm text-muted-foreground">Loading...</p>
         </div>
      </Container>
   );
}
