import { Suspense } from 'react';
import {
   NavigationMenu,
   NavigationMenuItem,
   NavigationMenuLink,
   NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Container } from '@/components/shared/container';
import { NavLinks } from '@/components/shared/header/nav-links';
import { NavLinksFallback } from '@/components/shared/header/nav-links-fallback';
import { MobileMenu } from '@/components/shared/header/mobile-menu';
import { MobileMenuFallback } from '@/components/shared/header/mobile-menu-fallback';
import { cn } from '@/lib/utils';

export function Header() {
   return (
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
         <Container className="flex h-16 items-center justify-between">
            {/* Logo/Brand */}
            <div className="flex items-center">
               <NavigationMenu>
                  <NavigationMenuList>
                     <NavigationMenuItem>
                        <NavigationMenuLink
                           href="/"
                           className={cn(
                              'text-xl font-semibold hover:bg-transparent focus:bg-transparent'
                           )}
                        >
                           Atra Solutions
                        </NavigationMenuLink>
                     </NavigationMenuItem>
                  </NavigationMenuList>
               </NavigationMenu>
            </div>

            {/* Navigation Links */}
            <Suspense fallback={<NavLinksFallback />}>
               <NavLinks />
            </Suspense>

            {/* Actions */}
            <div className="flex items-center gap-2">
               {/* Mobile: Icon only */}
               <ThemeToggle variant="mobile-icon" className="md:hidden" />
               {/* Mobile Menu */}
               <Suspense fallback={<MobileMenuFallback />}>
                  <MobileMenu />
               </Suspense>
               {/* Desktop: Button with text */}
               <ThemeToggle variant="desktop" className="hidden md:flex" />
            </div>
         </Container>
      </header>
   );
}
