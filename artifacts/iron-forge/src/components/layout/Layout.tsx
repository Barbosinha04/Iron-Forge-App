import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col relative selection:bg-primary selection:text-primary-foreground">
      {/* Global Noise Texture overlay */}
      <div className="fixed inset-0 bg-noise pointer-events-none z-50"></div>
      
      <Navbar />
      <main className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
