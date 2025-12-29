'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { AnimatePresence, motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ThemeToggleProps = {
   variant?: 'desktop' | 'mobile' | 'mobile-icon';
   colorScheme?: 'light' | 'dark';
};

export function ThemeToggle({
   variant = 'desktop',
   colorScheme = 'dark',
}: ThemeToggleProps) {
   const { setTheme, theme, resolvedTheme } = useTheme();

   // Prevent hydration mismatch by defaulting to light theme during SSR
   // useTheme() returns undefined during SSR, so we default to 'light'
   // This ensures server and client render the same initial state
   const currentTheme = resolvedTheme ?? theme ?? 'light';
   const isDark = currentTheme === 'dark';

   const toggleTheme = () => {
      setTheme(isDark ? 'light' : 'dark');
   };

   const iconVariants = {
      initial: { scale: 0.6, rotate: -180, opacity: 0 },
      animate: { scale: 1, rotate: 0, opacity: 1 },
      exit: { scale: 0.6, rotate: 180, opacity: 0 },
   };

   const iconTransition = {
      type: 'spring' as const,
      stiffness: 400,
      damping: 25,
      mass: 0.6,
   };

   // Mobile icon variant (header icon button)
   if (variant === 'mobile-icon') {
      return (
         <Button
            type="button"
            size="icon"
            variant="ghost"
            onClick={toggleTheme}
            className={cn(
               'inline-flex items-center justify-center rounded-full',
               colorScheme === 'light'
                  ? 'bg-slate-900/10 text-slate-900 dark:bg-white/20 dark:text-foreground hover:bg-slate-900/20 dark:hover:bg-white/30'
                  : 'bg-black/20 text-white hover:bg-black/40'
            )}
            aria-label="تغییر تم"
         >
            <div
               className="relative flex h-5 w-5 items-center justify-center"
               suppressHydrationWarning
            >
               <AnimatePresence initial={false}>
                  {isDark ? (
                     <motion.div
                        key="moon"
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={iconVariants}
                        transition={iconTransition}
                        className="absolute inset-0 flex items-center justify-center"
                        suppressHydrationWarning
                     >
                        <Moon className="h-5 w-5" />
                     </motion.div>
                  ) : (
                     <motion.div
                        key="sun"
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={iconVariants}
                        transition={iconTransition}
                        className="absolute inset-0 flex items-center justify-center"
                        suppressHydrationWarning
                     >
                        <Sun className="h-5 w-5" />
                     </motion.div>
                  )}
               </AnimatePresence>
            </div>
         </Button>
      );
   }

   // Mobile variant (full button in dropdown menu)
   if (variant === 'mobile') {
      return (
         <Button
            type="button"
            onClick={toggleTheme}
            className="w-full rounded-[8px] bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 flex-row-reverse gap-2"
            aria-label="تغییر تم"
         >
            <div className="relative h-4 w-4" suppressHydrationWarning>
               <AnimatePresence initial={false}>
                  {isDark ? (
                     <motion.div
                        key="moon"
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={iconVariants}
                        transition={iconTransition}
                        className="absolute inset-0"
                        suppressHydrationWarning
                     >
                        <Moon className="h-4 w-4" />
                     </motion.div>
                  ) : (
                     <motion.div
                        key="sun"
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={iconVariants}
                        transition={iconTransition}
                        className="absolute inset-0"
                        suppressHydrationWarning
                     >
                        <Sun className="h-4 w-4" />
                     </motion.div>
                  )}
               </AnimatePresence>
            </div>
            <motion.span
               key={isDark ? 'dark' : 'light'}
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.2 }}
            >
               {isDark ? 'تاریک' : 'روشن'}
            </motion.span>
         </Button>
      );
   }

   // Desktop variant (button with text)
   return (
      <Button
         type="button"
         onClick={toggleTheme}
         className={cn(
            'hidden rounded-[8px] px-4 py-2 text-sm font-semibold shadow-md backdrop-blur-sm lg:inline-flex flex-row-reverse gap-2',
            colorScheme === 'light'
               ? 'bg-slate-900/10 text-slate-900 dark:bg-white/10 dark:text-foreground hover:bg-slate-900/20 dark:hover:bg-white/20'
               : 'bg-white/10 text-white hover:bg-white/20'
         )}
         aria-label="تغییر تم"
      >
         <div className="relative h-4 w-4">
            <AnimatePresence initial={false}>
               {isDark ? (
                  <motion.div
                     key="moon"
                     initial="initial"
                     animate="animate"
                     exit="exit"
                     variants={iconVariants}
                     transition={iconTransition}
                     className="absolute inset-0"
                  >
                     <Moon className="h-4 w-4" />
                  </motion.div>
               ) : (
                  <motion.div
                     key="sun"
                     initial="initial"
                     animate="animate"
                     exit="exit"
                     variants={iconVariants}
                     transition={iconTransition}
                     className="absolute inset-0"
                  >
                     <Sun className="h-4 w-4" />
                  </motion.div>
               )}
            </AnimatePresence>
         </div>
         <motion.span
            key={isDark ? 'dark' : 'light'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
         >
            {isDark ? 'تاریک' : 'روشن'}
         </motion.span>
      </Button>
   );
}
