'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
   NavigationMenu,
   NavigationMenuItem,
   NavigationMenuLink,
   NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';

const navItems = [
   { href: '/', label: 'Home' },
   { href: '/products', label: 'Products' },
   { href: '/users', label: 'Users' },
];

export function NavLinks() {
   const pathname = usePathname();

   return (
      <nav className="hidden items-center gap-1 md:flex">
         <NavigationMenu>
            <NavigationMenuList>
               {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                     <NavigationMenuItem key={item.href}>
                        <NavigationMenuLink asChild>
                           <Link
                              href={item.href}
                              className={cn(
                                 'rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                 isActive
                                    ? 'bg-accent text-accent-foreground'
                                    : 'hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground'
                              )}
                              aria-current={isActive ? 'page' : undefined}
                           >
                              {item.label}
                           </Link>
                        </NavigationMenuLink>
                     </NavigationMenuItem>
                  );
               })}
            </NavigationMenuList>
         </NavigationMenu>
      </nav>
   );
}
