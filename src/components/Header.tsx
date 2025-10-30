
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, HardHat } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", to: "/" },
    { name: "Features", to: "/features" },
    { name: "Prijzen", to: "/pricing" },
    { name: "Dashboard", to: "/dashboard" },
    { name: "Login", to: "/login" },
  ];

  return (
    <header className="relative z-50 w-full bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <HardHat className="w-8 h-8 text-orange-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-300 via-orange-400 via-pink-400 via-purple-500 to-blue-400 bg-clip-text text-transparent animate-gradient-slide bg-300% relative">
              Innovars AI CRM
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                className="relative text-white/90 font-medium transition-colors duration-200 hover:bg-gradient-to-r hover:from-yellow-300 hover:via-orange-400 hover:via-pink-400 hover:via-purple-500 hover:to-blue-400 hover:bg-clip-text hover:text-transparent hover:animate-gradient-slide hover:bg-300%"
              >
                {item.name}
              </Link>
            ))}
            <Button 
              variant="outline" 
              className="bg-white/20 border-white/30 text-white hover:bg-white/30 hover:text-white"
            >
              Probeer gratis
            </Button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white/10 backdrop-blur-md border-b border-white/20">
            <div className="px-4 py-2 space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  className="block py-2 text-white/90 transition-colors duration-200 hover:bg-gradient-to-r hover:from-yellow-300 hover:via-orange-400 hover:via-pink-400 hover:via-purple-500 hover:to-blue-400 hover:bg-clip-text hover:text-transparent hover:animate-gradient-slide hover:bg-300%"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button 
                variant="outline" 
                className="w-full mt-2 bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                Probeer gratis
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
