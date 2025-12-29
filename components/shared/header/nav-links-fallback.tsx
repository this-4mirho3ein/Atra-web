import Link from 'next/link';
import {
   NavigationMenu,
   NavigationMenuItem,
   NavigationMenuLink,
   NavigationMenuList,
} from '@/components/ui/navigation-menu';

export function NavLinksFallback() {
   return (
      <nav className="hidden items-center gap-1 md:flex">
         <NavigationMenu>
            <NavigationMenuList>
               <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                     <Link
                        href="/"
                        className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                     >
                        Home
                     </Link>
                  </NavigationMenuLink>
               </NavigationMenuItem>
               <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                     <Link
                        href="/products"
                        className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                     >
                        Products
                     </Link>
                  </NavigationMenuLink>
               </NavigationMenuItem>
               <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                     <Link
                        href="/users"
                        className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                     >
                        Users
                     </Link>
                  </NavigationMenuLink>
               </NavigationMenuItem>
            </NavigationMenuList>
         </NavigationMenu>
      </nav>
   );
}
