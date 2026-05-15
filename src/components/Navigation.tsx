import { cn } from "../lib/utils";
import { Search, ShoppingCart, User, Menu, X, Hexagon } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <nav className="absolute top-6 left-6 right-6 z-50 flex justify-between items-center pointer-events-none">
        
        {/* Left: Logo Button */}
        <Link 
          to="/" 
          className="pointer-events-auto nav-btn w-12 h-12 md:w-[5.5rem] md:h-[5.5rem] shrink-0 p-2"
        >
          <div className="w-full h-full bg-foreground rounded-full flex items-center justify-center text-background font-display text-xs md:text-xl">
            F/R
          </div>
        </Link>
        
        {/* Right (Desktop) */}
        <div className="hidden md:flex items-center space-x-4 pointer-events-auto">
          {/* Search Button */}
          <button className="nav-btn w-[5.5rem] h-[5.5rem] shrink-0 hover:bg-foreground text-foreground hover:text-background transition-colors group">
            <Search className="w-6 h-6 currentColor" strokeWidth={2} />
          </button>
          
          {/* Cart Button */}
          <Link to="/cart" className="nav-btn w-[5.5rem] h-[5.5rem] shrink-0 relative hover:bg-foreground text-foreground hover:text-background transition-colors group">
            <ShoppingCart className="w-6 h-6 currentColor" strokeWidth={2} />
            <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-foreground group-hover:bg-background animate-pulse" />
          </Link>
          
          {/* Contact Pill */}
          <Link to="/contact" className="pill-container h-[5.5rem] shrink-0 hover:bg-foreground text-foreground hover:text-background transition-colors group">
            <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center shrink-0">
              <User className="w-6 h-6 text-background" strokeWidth={2} />
            </div>
            <span className="font-display tracking-[0.2em] text-sm pr-4">CONTACT</span>
          </Link>
        </div>

        {/* Right (Mobile) */}
        <div className="md:hidden pointer-events-auto shrink-0 relative">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-12 h-12 rounded-full bg-primary flex items-center justify-center border border-primary-foreground/10"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>

          {/* Mobile Dropdown */}
          {isMobileMenuOpen && (
            <div className="absolute top-16 right-0 w-48 bg-primary rounded-2xl overflow-hidden border border-foreground/10 shadow-xl flex flex-col py-2">
              <button onClick={() => setIsMobileMenuOpen(false)} className="px-6 py-4 flex items-center space-x-3 hover:bg-foreground/5 w-full text-left">
                <Search className="w-4 h-4 text-foreground" />
                <span className="text-foreground font-display text-xs tracking-widest uppercase">Search</span>
              </button>
              <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="px-6 py-4 flex items-center space-x-3 hover:bg-foreground/5 border-t border-foreground/5">
                <ShoppingCart className="w-4 h-4 text-foreground" />
                <span className="text-foreground font-display text-xs tracking-widest uppercase">Cart</span>
              </Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="px-6 py-4 flex items-center space-x-3 hover:bg-foreground/5 border-t border-foreground/5">
                <User className="w-4 h-4 text-foreground" />
                <span className="text-foreground font-display text-xs tracking-widest uppercase">Contact</span>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
