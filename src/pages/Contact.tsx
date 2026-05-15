import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div className="pt-32 px-4 md:px-8 max-w-2xl mx-auto w-full min-h-screen flex flex-col justify-center pb-32">
      <h1 className="text-4xl md:text-6xl font-display text-foreground uppercase tracking-wider mb-4">
        Transmission
      </h1>
      <p className="text-foreground/60 font-sans mb-12 text-lg">
        Establish a direct neural link or send a standard message.
      </p>
      
      <form className="space-y-8">
        <div className="space-y-2">
          <label className="block text-foreground font-display tracking-widest text-xs uppercase">Identification</label>
          <input type="text" className="w-full bg-foreground/5 border border-foreground/10 text-foreground font-sans p-4 focus:outline-none focus:border-foreground transition-colors" placeholder="Alias // Designation" />
        </div>
        <div className="space-y-2">
          <label className="block text-foreground font-display tracking-widest text-xs uppercase">Signal Origin</label>
          <input type="email" className="w-full bg-foreground/5 border border-foreground/10 text-foreground font-sans p-4 focus:outline-none focus:border-foreground transition-colors" placeholder="Contact vector (Email)" />
        </div>
        <div className="space-y-2">
          <label className="block text-foreground font-display tracking-widest text-xs uppercase">Data Payload</label>
          <textarea rows={5} className="w-full bg-foreground/5 border border-foreground/10 text-foreground font-sans p-4 focus:outline-none focus:border-foreground transition-colors resize-none" placeholder="Message contents..." />
        </div>
        
        <button type="button" className="bg-foreground text-background font-display uppercase tracking-[0.2em] px-10 py-4 font-medium hover:bg-foreground/80 transition-colors">
          Transmit
        </button>
      </form>
    </div>
  );
}
