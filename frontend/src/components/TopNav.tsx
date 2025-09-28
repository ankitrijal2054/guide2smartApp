/**
 * Top navigation component with hamburger menu, logo, and theme toggle
 * Responsive design with mobile-friendly navigation
 */

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const navigationItems = [
  { name: "Home", href: "/" },
  //{ name: "Study Prep", href: "/studyprep" },
  //{ name: "Interview Prep", href: "/interview-prep" },
  { name: "About Us", href: "/aboutus" },
  { name: "Contact Us", href: "/contactus" },
];

export function TopNav() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const NavLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => {
    const isActive = location.pathname === href;
    
    return (
      <Link
        to={href}
        onClick={onClick}
        className={cn(
          "block px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md",
          isActive
            ? "text-primary bg-primary-light"
            : "text-muted-foreground hover:text-foreground hover:bg-accent"
        )}
      >
        {children}
      </Link>
    );
  };

  // Scroll to top of home screen if already on home
  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Hamburger menu */}
          <div className="flex items-center space-x-4">
            <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-12 h-12 p-0 focus:outline-none focus:ring-0"
                  aria-label="Open navigation menu"
                  style={{ outline: 'none', boxShadow: 'none' }}
                >
                  <Menu className="h-7 w-7" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={8} className="min-w-[220px] py-2" style={{ outline: 'none', boxShadow: 'none' }}>
                <div className="flex flex-col gap-1.5">
                  {navigationItems.map((item) => (
                    <DropdownMenuItem
                      key={item.href}
                      asChild
                      className="text-base"
                      onSelect={() => setIsOpen(false)}
                    >
                      <NavLink href={item.href} onClick={() => setIsOpen(false)}>{item.name}</NavLink>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="p-0" onSelect={() => setIsOpen(false)}>
                    <Button
                      size="sm"
                      className="w-full bg-primary hover:bg-primary-hover text-primary-foreground mt-0"
                      onClick={() => setIsOpen(false)}
                      style={{ outline: 'none', boxShadow: 'none' }}
                    >
                      <Link to="/studyprep">Get Started</Link>
                    </Button>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Center: Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 group transition-transform duration-200 hover:scale-105"
            onClick={handleLogoClick}
          >
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              guide2smart AI
            </span>
          </Link>

          {/* Right: Theme toggle */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}