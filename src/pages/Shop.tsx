import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function Shop() {
  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <div className="mb-12 flex items-baseline justify-between">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display uppercase tracking-wider text-foreground">Catalog</h1>
        <span className="text-foreground/50 font-display tracking-widest text-sm uppercase">/// 2026 Season</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {products.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`} className="group block">
            <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-foreground/5 border border-foreground/10 rounded-tr-3xl">
              <img 
                src={product.image} 
                alt={product.name} referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute top-4 left-4 bg-background/60 backdrop-blur-md px-3 py-1 font-display text-xs tracking-widest uppercase text-foreground border border-foreground/10">
                {product.category}
              </div>
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-display tracking-[0.1em] text-lg text-foreground mb-1 uppercase">{product.name}</h3>
                <p className="font-sans text-sm text-foreground/50 line-clamp-2 max-w-xs">{product.description}</p>
              </div>
              <div className="font-display text-lg text-foreground tracking-widest">
                ${product.price}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
