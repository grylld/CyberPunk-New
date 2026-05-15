import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

export default function Cart() {
  return (
    <div className="pt-32 px-4 md:px-8 max-w-4xl mx-auto w-full min-h-screen text-foreground">
      <Link to="/shop" className="inline-flex items-center space-x-2 text-foreground/60 hover:text-foreground transition-colors mb-12">
        <ChevronLeft className="w-5 h-5" />
        <span className="font-display tracking-widest text-xs uppercase">Continue Shopping</span>
      </Link>
      
      <h1 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-16 border-b border-foreground/10 pb-8 hover:border-foreground/30 transition-colors">
        System_Cart
      </h1>
      
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-24 h-24 mb-6 rounded-full border border-dashed border-foreground/20 flex items-center justify-center">
          <div className="w-2 h-2 bg-foreground/20 rounded-full animate-ping" />
        </div>
        <p className="font-display tracking-widest text-foreground/50 uppercase">Cart is Empty</p>
        <p className="font-sans text-foreground/40 text-sm mt-2">Initialize a purchase in the catalog.</p>
        
        <Link to="/shop" className="mt-12 bg-transparent border border-foreground text-foreground font-display tracking-[0.2em] text-sm uppercase px-8 py-4 hover:bg-foreground hover:text-background transition-colors">
          Browse Catalog
        </Link>
      </div>
    </div>
  );
}
