import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Globe, Menu, X } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated, isLoading } = useAuth();
  const isMobile = useIsMobile();

  const navigation = [
    { name: 'Explore Villages', href: '/explore' },
    { name: 'Marketplace', href: '/marketplace' },
    { name: 'Digital Skills', href: '/skills' },
    { name: 'Our Impact', href: '/impact' },
  ];

  const isActive = (href: string) => location === href;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-terracotta to-coral rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-poppins font-bold text-xl text-gray-900">Roots to Realities</h1>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <Button
                  variant="ghost"
                  className={`text-gray-700 hover:text-terracotta transition-colors ${
                    isActive(item.href) ? 'text-terracotta font-medium' : ''
                  }`}
                >
                  {item.name}
                </Button>
              </Link>
            ))}
          </div>
          
          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="w-8 h-8 animate-spin border-2 border-terracotta border-t-transparent rounded-full" />
            ) : isAuthenticated && user ? (
              <div className="flex items-center space-x-4">
                {user.profileImageUrl && (
                  <img 
                    src={user.profileImageUrl} 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full object-cover"
                  />
                )}
                <span className="hidden md:block text-gray-700">
                  {user.firstName || user.email}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = "/api/logout"}
                  className="hidden md:block border-terracotta text-terracotta hover:bg-terracotta hover:text-white"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = "/api/login"}
                  className="hidden md:block border-terracotta text-terracotta hover:bg-terracotta hover:text-white"
                >
                  Login
                </Button>
                <Button
                  size="sm"
                  onClick={() => window.location.href = "/api/login"}
                  className="bg-terracotta hover:bg-terracotta/90 text-white"
                >
                  Get Started
                </Button>
              </>
            )}
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-gray-700 hover:text-terracotta transition-colors ${
                      isActive(item.href) ? 'text-terracotta font-medium' : ''
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Button>
                </Link>
              ))}
              
              {/* Mobile Auth */}
              <div className="pt-4 border-t">
                {isAuthenticated && user ? (
                  <Button
                    variant="outline"
                    className="w-full border-terracotta text-terracotta hover:bg-terracotta hover:text-white"
                    onClick={() => {
                      setIsOpen(false);
                      window.location.href = "/api/logout";
                    }}
                  >
                    Logout
                  </Button>
                ) : (
                  <Button
                    className="w-full bg-terracotta hover:bg-terracotta/90 text-white"
                    onClick={() => {
                      setIsOpen(false);
                      window.location.href = "/api/login";
                    }}
                  >
                    Login
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
