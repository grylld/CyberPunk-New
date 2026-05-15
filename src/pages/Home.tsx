import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function Home() {
  const pinProducts = {
    mk1: products.find(p => p.id === "neurovibe-mk1"),
    voidblade: products.find(p => p.id === "voidblade"),
    shadow: products.find(p => p.id === "shadow-circuit"),
  };

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      <section className="relative w-full h-screen overflow-hidden flex flex-col">
        {/* Background Video */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260303_175853_da9ead9c-0e05-40d9-b9bd-06a9b5a73d27.mp4" type="video/mp4" />
        </video>

        {/* Grid Lines */}
        <div className="absolute inset-0 pointer-events-none border-[1px] border-foreground/5 z-[60]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-[1px] bg-foreground/5 z-0"></div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[1px] bg-foreground/5 z-0"></div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-background/80 via-background/30 to-transparent" />

        {/* Product Pins (Desktop only) */}
        <div className="hidden md:block absolute inset-0 z-40 pointer-events-none">
          {/* Pin 1: NEUROVIBE MK-I */}
          <div className="absolute top-[18%] left-[8%] flex items-center group pointer-events-auto">
            <Link to={`/product/neurovibe-mk1`} className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <div className="flex flex-col items-end">
                <span className="text-foreground font-sans text-sm font-medium tracking-[0.15em] uppercase">{pinProducts.mk1?.name}</span>
                <span className="text-foreground font-sans text-sm">${pinProducts.mk1?.price}</span>
              </div>
              <div className="pin-line w-20" />
              <div className="pin-circle w-2.5 h-2.5 group-hover:bg-foreground/20 transition-all" />
            </Link>
          </div>

          {/* Pin 2: VOIDBLADE */}
          <div className="absolute top-[42%] right-[8%] flex items-center group pointer-events-auto">
            <Link to={`/product/voidblade`} className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <div className="pin-circle w-2.5 h-2.5 group-hover:bg-foreground/20 transition-all" />
              <div className="pin-line w-16" />
              <div className="flex flex-col items-start">
                <span className="text-foreground font-sans font-medium tracking-[0.15em] text-sm uppercase">{pinProducts.voidblade?.name}</span>
                <span className="text-foreground font-sans text-sm">${pinProducts.voidblade?.price}</span>
              </div>
            </Link>
          </div>

          {/* Pin 3: SHADOW CIRCUIT JACKET */}
          <div className="absolute top-[58%] right-[8%] flex items-center group pointer-events-auto">
            <Link to={`/product/shadow-circuit`} className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <div className="pin-circle w-2.5 h-2.5 group-hover:bg-foreground/20 transition-all" />
              <div className="pin-line w-16" />
              <div className="flex flex-col items-start">
                <span className="text-foreground font-sans font-medium tracking-[0.15em] text-sm uppercase">{pinProducts.shadow?.name}</span>
                <span className="text-foreground font-sans text-sm">${pinProducts.shadow?.price}</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Hero Headline */}
        <div className="absolute bottom-[8%] left-[3%] z-50 pointer-events-none">
          <h1 className="font-display text-foreground text-5xl sm:text-7xl md:text-8xl leading-[0.85] flex flex-col">
            <span>FUTURE</span>
            <span>FASHION,</span>
            <span className="opacity-80">REDEFINED.</span>
          </h1>
        </div>

        {/* Shop Button */}
        <a 
          href="#featured-products" 
          className="absolute bottom-0 right-0 z-50 bg-background text-foreground rounded-tl-[2.5rem] border-l border-t border-foreground/10 hover:bg-foreground hover:text-background transition-colors px-10 py-6 md:px-20 md:py-10 flex items-center justify-center group"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="font-display md:text-xl tracking-[0.3em] uppercase">Explore</span>
        </a>
      </section>

      {/* Featured Products Section */}
      <section id="featured-products" className="py-32 px-4 md:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <div className="mb-16 flex items-baseline justify-between border-b border-foreground/10 pb-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display uppercase tracking-wider text-foreground">Featured / Catalog</h2>
          <Link to="/shop" className="text-foreground/50 hover:text-foreground font-display tracking-widest text-sm uppercase transition-colors hidden sm:inline-block">View All</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.slice(0, 3).map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="group block">
              <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-foreground/5 border border-foreground/10 rounded-tr-3xl">
                <img 
                  src={product.image} 
                  alt={product.name} referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1 font-display text-xs tracking-widest uppercase text-foreground border border-foreground/10">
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
      </section>
    </div>
  );
}
