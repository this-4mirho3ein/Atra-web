import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import {
   Sheet,
   SheetContent,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from '@/components/ui/sheet';
import Link from 'next/link';

const navItems = [
   { href: '/', label: 'Home' },
   { href: '/products', label: 'Products' },
   { href: '/users', label: 'Users' },
];

export function MobileMenuFallback() {
   return (
      <Sheet>
         <SheetTrigger asChild>
            <Button
               variant="ghost"
               size="icon"
               className="md:hidden"
               aria-label="Open menu"
            >
               <Menu className="h-5 w-5" />
            </Button>
         </SheetTrigger>
         <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <SheetHeader>
               <SheetTitle>Navigation</SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-2">
               {navItems.map((item) => (
                  <Link
                     key={item.href}
                     href={item.href}
                     className="rounded-md px-4 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                     {item.label}
                  </Link>
               ))}
            </nav>
         </SheetContent>
      </Sheet>
   );
}
