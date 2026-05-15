import { Navigation } from "./Navigation";
import { Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background flex flex-col">
      <Navigation />
      <main className="flex-grow flex flex-col relative">
        <Outlet />
      </main>
    </div>
  );
}
