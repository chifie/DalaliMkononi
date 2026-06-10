import * as React from 'react';
import { Link } from '@tanstack/react-router';
import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import { Home, Search, Users, Info, ChevronDown, Menu } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for merging tailwind classes safely, 
 * following the project's dependency standards.
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const NavigationBar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="bg-primary text-primary-foreground p-1 rounded">
            <Home size={20} />
          </div>
          <span>DalaliMkononi</span>
        </div>

        <NavigationMenu.Root className="relative z-10 hidden md:flex">
          <NavigationMenu.List className="group flex flex-1 list-none items-center justify-center space-x-1">
            <NavigationItem to="/" label="Home" icon={<Home size={16} />} />
            <NavigationItem to="/properties" label="Properties" icon={<Search size={16} />} />
            
            <NavigationMenu.Item>
              <NavigationMenu.Trigger className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                Resources
                <ChevronDown
                  className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="absolute left-0 top-0 w-full md:w-auto bg-popover text-popover-foreground p-4 rounded-lg shadow-lg ring-1 ring-black/5">
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                  <ListItem to="/agents" title="Find Agents">
                    Connect with top-rated brokers in your area.
                  </ListItem>
                  <ListItem to="/about" title="About Us">
                    Learn about our mission to digitize real estate.
                  </ListItem>
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>

          <div className="perspective-[2000px] absolute left-0 top-full flex justify-center">
            <NavigationMenu.Viewport className="relative mt-[10px] h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 md:w-[var(--radix-navigation-menu-viewport-width)]" />
          </div>
        </NavigationMenu.Root>

        <div className="flex items-center gap-4">
          <button className="md:hidden p-2 rounded-md hover:bg-accent" aria-label="Toggle Menu">
            <Menu size={24} />
          </button>
          <Link to="/auth/login" className="hidden md:inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
};

const NavigationItem = ({ to, label, icon }: { to: string; label: string; icon: React.ReactNode }) => (
  <NavigationMenu.Item>
    <Link
      to={to}
      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
      activeProps={{ className: "bg-accent text-accent-foreground" }}
    >
      <span className="mr-2">{icon}</span>
      {label}
    </Link>
  </NavigationMenu.Item>
);

const ListItem = ({ to, title, children }: { to: string; title: string; children: React.ReactNode }) => (
  <li>
    <Link to={to} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
      <div className="text-sm font-medium leading-none">{title}</div>
      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
    </Link>
  </li>
);