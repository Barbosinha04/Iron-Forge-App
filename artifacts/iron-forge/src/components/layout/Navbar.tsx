import { Link, useLocation } from "wouter";
import { Dumbbell, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "especialidades", label: "Especialidades" },
  { id: "sobre", label: "Sobre" },
  { id: "planos", label: "Planos" },
  { id: "faq", label: "FAQ" },
];

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    if (location !== "/") {
      setLocation("/");
      // wait for navigation, then scroll
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Dumbbell className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-display text-2xl tracking-wider font-bold">IRON FORGE</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`/#${s.id}`}
              onClick={(e) => handleSectionClick(e, s.id)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider font-display"
            >
              {s.label}
            </a>
          ))}
          <Link
            href="/dashboard"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider font-display"
          >
            Dashboard
          </Link>
          <Link
            href="/agendar"
            className="bg-primary text-primary-foreground px-6 py-2 text-sm font-display tracking-widest uppercase font-bold clip-diagonal hover:bg-primary/90 transition-all duration-300 hover:scale-105"
          >
            Agendar Treino
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`/#${s.id}`}
                onClick={(e) => handleSectionClick(e, s.id)}
                className="text-base font-display uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
              >
                {s.label}
              </a>
            ))}
            <Link
              href="/dashboard"
              className="text-base font-display uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/agendar"
              className="bg-primary text-primary-foreground px-6 py-3 text-sm font-display tracking-widest uppercase font-bold clip-diagonal hover:bg-primary/90 transition-all duration-300 inline-block w-full text-center"
            >
              Agendar Treino
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
