import { format, addDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Dumbbell, Calendar as CalendarIcon, Flame, Trophy, TrendingUp, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function Dashboard() {
  // Hardcoded mock data for demonstration
  const nextWorkoutDate = addDays(new Date(), 1);
  nextWorkoutDate.setHours(18, 0, 0);
  
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-10">
        <h1 className="text-4xl font-display font-bold uppercase tracking-wider">Painel do Atleta</h1>
        <p className="text-muted-foreground">O trabalho só termina quando a meta for alcançada.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Next Workout Hero Card */}
          <Card className="bg-card border-primary overflow-hidden relative clip-diagonal">
            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 text-primary mb-6">
                <Flame className="w-6 h-6" />
                <span className="font-display font-bold tracking-widest uppercase">Próxima Batalha</span>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h2 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-2">
                    Membros Inferiores
                  </h2>
                  <p className="text-xl text-muted-foreground flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5" />
                    {format(nextWorkoutDate, "EEEE, dd 'de' MMMM", { locale: ptBR })}
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    às {format(nextWorkoutDate, "HH:mm")}
                  </p>
                </div>
                
                <Button className="bg-primary text-black font-display uppercase tracking-widest hover:bg-primary/90 h-14 px-8 clip-diagonal text-lg">
                  Ver Ficha
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Progress */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="font-display uppercase tracking-wider flex items-center gap-2 text-xl">
                <TrendingUp className="w-5 h-5 text-primary" /> Desempenho da Semana
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-end mb-4 mt-6">
                <div>
                  <span className="text-4xl font-display font-bold text-primary">4/5</span>
                  <span className="text-muted-foreground ml-2">Treinos concluídos</span>
                </div>
                <span className="text-sm font-bold text-green-500">80% da meta</span>
              </div>
              
              <div className="w-full bg-secondary h-4 rounded-none overflow-hidden relative">
                <div className="absolute top-0 left-0 h-full bg-primary w-[80%] transition-all duration-1000"></div>
                {/* Vertical markers to make it look industrial */}
                <div className="absolute top-0 left-[20%] w-0.5 h-full bg-background"></div>
                <div className="absolute top-0 left-[40%] w-0.5 h-full bg-background"></div>
                <div className="absolute top-0 left-[60%] w-0.5 h-full bg-background"></div>
                <div className="absolute top-0 left-[80%] w-0.5 h-full bg-background"></div>
              </div>

              <div className="grid grid-cols-5 gap-2 mt-6">
                {['Seg', 'Ter', 'Qua', 'Qui', 'Sex'].map((day, i) => (
                  <div key={i} className={`flex flex-col items-center justify-center p-3 border ${i < 4 ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground'}`}>
                    <span className="text-xs uppercase font-bold">{day}</span>
                    {i < 4 ? <CheckCircle className="w-5 h-5 mt-2" /> : <div className="w-5 h-5 mt-2 rounded-full border-2 border-border border-dashed"></div>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Status & Updates */}
        <div className="space-y-8">
          
          {/* Status Card */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display uppercase tracking-wider flex items-center gap-2 text-xl">
                <Trophy className="w-5 h-5 text-primary" /> Status da Consultoria
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">Plano Atual</span>
                <span className="font-bold text-lg text-foreground">Presencial + Online</span>
              </div>
              
              <div className="h-px w-full bg-border"></div>
              
              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">Vencimento</span>
                <span className="font-bold text-lg text-foreground">15 de Novembro</span>
              </div>

              <div className="h-px w-full bg-border"></div>

              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">Sessões Presenciais Restantes</span>
                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl font-bold text-primary">2</span>
                  <span className="text-sm text-muted-foreground">de 4 neste mês</span>
                </div>
              </div>

              <Button variant="outline" className="w-full border-border hover:bg-secondary font-display uppercase tracking-widest mt-4">
                Renovar Plano
              </Button>
            </CardContent>
          </Card>

          {/* Trainer Message */}
          <Card className="bg-secondary/50 border-border">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-card rounded-full border-2 border-primary flex items-center justify-center shrink-0">
                  <Dumbbell className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-2">Mensagem do Trainer</h4>
                  <p className="text-sm text-muted-foreground italic border-l-2 border-primary/50 pl-3">
                    "A carga do terra de ontem subiu muito fácil. Prepare-se mentalmente porque na próxima semana vamos testar sua 1RM."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}

// Add the missing CheckCircle icon if not imported
function CheckCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
