import * as React from "react";
import { Link } from "@tanstack/react-router";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { Home, Search, ChevronDown, Menu, X } from "lucide-react";

export const NavigationBar = () => {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-xl tracking-tight hover:opacity-80 transition-opacity"
        >
          <div className="bg-primary text-primary-foreground p-1 rounded">
            <Home size={20} />
          </div>
          <span>DalaliMkononi</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex">
          <NavigationMenu.Root className="relative z-10">
            <NavigationMenu.List className="group flex flex-1 list-none items-center justify-center space-x-1">
              <NavigationMenu.Item>
                <NavigationMenu.Link asChild>
                  <Link
                    to="/"
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                    activeProps={{ className: "bg-accent text-accent-foreground" }}
                  >
                    <span className="mr-2">
                      <Home size={16} />
                    </span>
                    Home
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>

              <NavigationMenu.Item>
                <NavigationMenu.Link asChild>
                  <Link
                    to="/properties"
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                    activeProps={{ className: "bg-accent text-accent-foreground" }}
                  >
                    <span className="mr-2">
                      <Search size={16} />
                    </span>
                    Properties
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>

              <NavigationMenu.Item>
                <NavigationMenu.Trigger className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none data-[state=open]:bg-accent/50">
                  Resources
                  <ChevronDown
                    className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-0 w-full md:w-auto bg-popover text-popover-foreground rounded-lg shadow-lg ring-1 ring-black/5">
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    <li>
                      <NavigationMenu.Link asChild>
                        <Link
                          to="/agents"
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">Find Agents</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Connect with top-rated brokers in your area.
                          </p>
                        </Link>
                      </NavigationMenu.Link>
                    </li>
                    <li>
                      <NavigationMenu.Link asChild>
                        <Link
                          to="/about"
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">About Us</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Learn about our mission to digitize real estate.
                          </p>
                        </Link>
                      </NavigationMenu.Link>
                    </li>
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            </NavigationMenu.List>
          </NavigationMenu.Root>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          <Link
            to="/auth/login"
            className="hidden md:inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            Get Started
          </Link>
          <button
            className="md:hidden p-2 rounded-md hover:bg-accent"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-background animate-[fadeIn_0.2s_ease-out]">
          <nav className="container flex flex-col py-3 gap-1">
            <Link
              to="/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium hover:bg-accent transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              <Home size={18} />
              Home
            </Link>
            <Link
              to="/properties"
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium hover:bg-accent transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              <Search size={18} />
              Properties
            </Link>
            <Link
              to="/agents"
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium hover:bg-accent transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Agents
            </Link>
            <Link
              to="/about"
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium hover:bg-accent transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
            <div className="border-t mt-2 pt-2">
              <Link
                to="/auth/login"
                className="flex items-center justify-center gap-2 mx-3 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
