'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
   Sheet,
   SheetContent,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
   { href: '/', label: 'Home' },
   { href: '/products', label: 'Products' },
   { href: '/users', label: 'Users' },
];

export function MobileMenu() {
   const [open, setOpen] = useState(false);
   const pathname = usePathname();

   return (
      <Sheet open={open} onOpenChange={setOpen}>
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
               {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                     <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                           'rounded-md px-4 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                           isActive
                              ? 'bg-accent text-accent-foreground'
                              : 'hover:bg-accent hover:text-accent-foreground'
                        )}
                        aria-current={isActive ? 'page' : undefined}
                     >
                        {item.label}
                     </Link>
                  );
               })}
            </nav>
         </SheetContent>
      </Sheet>
   );
}
