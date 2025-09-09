import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { gamingAssets } from "../data/static-data";

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <img 
              src={gamingAssets.navLogo} 
              alt="CK97 Gaming Logo" 
              className="h-8 w-auto rounded" 
            />
            <span className="text-xl font-bold text-primary">CK97</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link 
              href="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              data-testid="link-nav-home"
            >
              Home
            </Link>
            <Link 
              href="/leaderboards"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/leaderboards') 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              data-testid="link-nav-leaderboards"
            >
              Leaderboards
            </Link>
            <Link 
              href="/rewards"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/rewards') 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              data-testid="link-nav-rewards"
            >
              Rewards
            </Link>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-foreground hover:text-primary"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <Link 
                href="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/') 
                    ? 'text-primary bg-primary/10' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-home"
              >
                Home
              </Link>
              <Link 
                href="/leaderboards"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/leaderboards') 
                    ? 'text-primary bg-primary/10' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-leaderboards"
              >
                Leaderboards
              </Link>
              <Link 
                href="/rewards"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/rewards') 
                    ? 'text-primary bg-primary/10' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-rewards"
              >
                Rewards
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
