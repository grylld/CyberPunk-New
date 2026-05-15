import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import { ChevronLeft, ShoppingCart } from "lucide-react";

export default function ProductView() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-32 px-4 md:px-8 text-center text-foreground h-screen flex flex-col justify-center items-center">
        <h1 className="text-4xl font-display mb-4 uppercase">Product Not Found</h1>
        <Link to="/shop" className="text-foreground/60 hover:text-foreground underline tracking-widest font-display text-sm">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 p-4 md:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-foreground/10 relative">
        <Link to="/shop" className="absolute top-24 md:top-8 left-4 md:left-8 flex items-center space-x-2 text-foreground/60 hover:text-foreground transition-colors z-10">
          <ChevronLeft className="w-5 h-5" />
          <span className="font-display tracking-widest text-xs uppercase">Back</span>
        </Link>
        <div className="relative w-full max-w-lg aspect-[4/5] overflow-hidden rounded-tl-3xl rounded-br-3xl bg-foreground/5 mt-16 md:mt-0">
          <img src={product.image} alt={product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-700" />
        </div>
      </div>
      
      <div className="w-full md:w-1/2 p-6 md:p-12 lg:p-24 flex flex-col justify-center relative">
        <div className="absolute top-0 right-0 p-8 hidden md:block">
          <span className="text-foreground/20 font-display text-[8rem] leading-none select-none">
            {product.id.slice(0, 2).toUpperCase()}
          </span>
        </div>
        
        <div className="relative z-10">
          <div className="text-foreground/50 font-display tracking-[0.2em] text-sm mb-4 uppercase">
            {product.category}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display text-foreground tracking-tight uppercase mb-6">
            {product.name}
          </h1>
          
          <div className="text-2xl md:text-3xl font-display text-foreground mb-8 border-l-2 border-foreground/30 pl-4 py-1">
            ${product.price}
          </div>
          
          <p className="text-foreground/70 font-sans text-lg mb-12 max-w-md leading-relaxed">
            {product.description}
          </p>
          
          <button className="w-full max-w-sm bg-foreground text-background font-display font-medium tracking-[0.15em] uppercase px-8 py-5 flex items-center justify-center space-x-4 hover:bg-foreground/90 transition-colors rounded-tr-2xl rounded-bl-2xl hover:scale-[1.02] active:scale-[0.98]">
            <span>Add to Cart</span>
            <ShoppingCart className="w-5 h-5" />
          </button>
          
          <div className="mt-12 flex space-x-8 text-foreground/40 font-display text-xs uppercase tracking-widest border-t border-foreground/10 pt-8 max-w-sm">
             <div className="flex flex-col space-y-1">
               <span className="text-foreground/80">Material</span>
               <span>Synth-weave</span>
             </div>
             <div className="flex flex-col space-y-1">
               <span className="text-foreground/80">Type</span>
               <span>Tactical UI</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
