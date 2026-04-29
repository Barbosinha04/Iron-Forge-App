import { Link } from "wouter";
import { Dumbbell } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Dumbbell className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-display text-2xl tracking-wider font-bold">IRON FORGE</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:block">
            Home
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:block">
            Dashboard
          </Link>
          <Link 
            href="/agendar" 
            className="bg-primary text-primary-foreground px-6 py-2 text-sm font-display tracking-widest uppercase font-bold clip-diagonal hover:bg-primary/90 transition-all duration-300 hover:scale-105"
          >
            Agendar Treino
          </Link>
        </div>
      </div>
    </nav>
  );
}
