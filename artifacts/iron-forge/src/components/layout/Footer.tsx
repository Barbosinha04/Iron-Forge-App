import { Dumbbell, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="w-8 h-8 text-primary" />
              <span className="font-display text-3xl tracking-wider font-bold">IRON FORGE</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Disciplina industrial, força bruta e alta performance. Não somos para todos, somos para quem leva o treino a sério.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-4 tracking-wide">Links</h4>
            <ul className="space-y-2">
              <li><a href="/#sobre" className="text-muted-foreground hover:text-primary transition-colors">Sobre o Trainer</a></li>
              <li><a href="/#especialidades" className="text-muted-foreground hover:text-primary transition-colors">Especialidades</a></li>
              <li><a href="/#planos" className="text-muted-foreground hover:text-primary transition-colors">Planos</a></li>
              <li><a href="/#faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-4 tracking-wide">Contato</h4>
            <ul className="space-y-2 mb-6">
              <li className="text-muted-foreground">contato@ironforge.com</li>
              <li className="text-muted-foreground">+55 (11) 99999-9999</li>
            </ul>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-secondary flex items-center justify-center hover:bg-primary transition-colors text-foreground">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary flex items-center justify-center hover:bg-primary transition-colors text-foreground">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary flex items-center justify-center hover:bg-primary transition-colors text-foreground">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Iron Forge. Todos os direitos reservados.
          </p>
          <div className="text-sm text-muted-foreground flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">Termos</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
