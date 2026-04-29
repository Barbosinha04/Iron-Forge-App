import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { format, parseISO, isAfter, startOfToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Dumbbell,
  Calendar as CalendarIcon,
  Flame,
  Trophy,
  TrendingUp,
  Mail,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useListAppointments,
  getListAppointmentsQueryKey,
} from "@workspace/api-client-react";

const STORAGE_KEY = "ironforge:lastEmail";

export function Dashboard() {
  const [email, setEmail] = useState<string>("");
  const [submittedEmail, setSubmittedEmail] = useState<string>("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) ?? "";
      if (stored) {
        setEmail(stored);
        setSubmittedEmail(stored);
      }
    } catch {
      // ignore
    }
  }, []);

  const queryParams = submittedEmail ? { email: submittedEmail } : undefined;
  const query = useListAppointments(queryParams, {
    query: {
      enabled: submittedEmail.length > 0,
      queryKey: getListAppointmentsQueryKey(queryParams),
    },
  });

  const appointments = query.data ?? [];
  const today = startOfToday();

  const nextWorkout = useMemo(() => {
    const upcoming = appointments
      .filter((a) => isAfter(parseISO(a.dataTreino + "T23:59:59"), today))
      .sort((a, b) => a.dataTreino.localeCompare(b.dataTreino));
    return upcoming[upcoming.length - 1] ?? upcoming[0] ?? null;
  }, [appointments, today]);

  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // ignore
    }
    setSubmittedEmail(trimmed);
  };

  if (!submittedEmail) {
    return (
      <div className="container mx-auto px-4 py-20 max-w-xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-display font-bold uppercase tracking-wider">
            Painel do Atleta
          </h1>
          <p className="text-muted-foreground mt-2">
            Informe seu e-mail para acessar seus agendamentos.
          </p>
        </div>
        <Card className="bg-card border-border">
          <CardContent className="p-8">
            <form onSubmit={handleSubmitEmail} className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="lookup-email"
                  className="uppercase font-display tracking-wider flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-primary" /> E-mail
                </Label>
                <Input
                  id="lookup-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background border-border h-12"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 bg-primary text-black font-display uppercase tracking-widest clip-diagonal hover:bg-primary/90"
              >
                Acessar Painel
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Ainda não agendou?{" "}
                <Link href="/agendar" className="text-primary hover:underline">
                  Marcar avaliação
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-display font-bold uppercase tracking-wider">
            Painel do Atleta
          </h1>
          <p className="text-muted-foreground">
            O trabalho só termina quando a meta for alcançada.
          </p>
          <p className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">
            Atleta: <span className="text-primary">{submittedEmail}</span>
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            try {
              window.localStorage.removeItem(STORAGE_KEY);
            } catch {
              // ignore
            }
            setSubmittedEmail("");
            setEmail("");
          }}
          className="border-border hover:bg-secondary font-display uppercase tracking-widest text-xs"
        >
          Trocar atleta
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-card border-primary overflow-hidden relative clip-diagonal">
            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 text-primary mb-6">
                <Flame className="w-6 h-6" />
                <span className="font-display font-bold tracking-widest uppercase">
                  Próxima Batalha
                </span>
              </div>

              {query.isLoading ? (
                <div className="flex items-center gap-3 py-8 text-muted-foreground">
                  <Loader2 className="w-5 h-5 animate-spin" /> Carregando agendamentos...
                </div>
              ) : nextWorkout ? (
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight mb-2">
                      {nextWorkout.objetivo}
                    </h2>
                    <p className="text-xl text-muted-foreground flex items-center gap-2">
                      <CalendarIcon className="w-5 h-5" />
                      {format(
                        parseISO(nextWorkout.dataTreino + "T00:00:00"),
                        "EEEE, dd 'de' MMMM",
                        { locale: ptBR },
                      )}
                    </p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      às {nextWorkout.horaTreino}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="py-6">
                  <p className="text-muted-foreground mb-4">
                    Nenhum agendamento futuro. Bora marcar o próximo treino?
                  </p>
                  <Link href="/agendar">
                    <Button className="bg-primary text-black font-display uppercase tracking-widest hover:bg-primary/90 h-12 px-6 clip-diagonal">
                      Agendar Treino
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="font-display uppercase tracking-wider flex items-center gap-2 text-xl">
                <TrendingUp className="w-5 h-5 text-primary" /> Histórico de Agendamentos
              </CardTitle>
            </CardHeader>
            <CardContent>
              {query.isLoading ? (
                <div className="flex items-center gap-3 py-6 text-muted-foreground">
                  <Loader2 className="w-5 h-5 animate-spin" /> Carregando...
                </div>
              ) : appointments.length === 0 ? (
                <p className="text-muted-foreground py-6">
                  Nada por aqui ainda. Seu primeiro treino não vai se marcar sozinho.
                </p>
              ) : (
                <div className="divide-y divide-border">
                  {appointments.map((a) => (
                    <div
                      key={a.id}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-display uppercase tracking-wider text-sm text-foreground">
                          {a.objetivo}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Nível: {a.experiencia}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-primary">
                          {format(
                            parseISO(a.dataTreino + "T00:00:00"),
                            "dd/MM/yyyy",
                            { locale: ptBR },
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">{a.horaTreino}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display uppercase tracking-wider flex items-center gap-2 text-xl">
                <Trophy className="w-5 h-5 text-primary" /> Status da Consultoria
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                  Total de agendamentos
                </span>
                <span className="font-display text-3xl font-bold text-primary">
                  {appointments.length}
                </span>
              </div>

              <div className="h-px w-full bg-border"></div>

              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                  Plano sugerido
                </span>
                <span className="font-bold text-lg text-foreground">
                  Presencial + Online
                </span>
              </div>

              <Link href="/agendar">
                <Button className="w-full bg-primary text-black hover:bg-primary/90 font-display uppercase tracking-widest mt-2 clip-diagonal">
                  Novo Agendamento
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-secondary/50 border-border">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-card rounded-full border-2 border-primary flex items-center justify-center shrink-0">
                  <Dumbbell className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-2">Mensagem do Trainer</h4>
                  <p className="text-sm text-muted-foreground italic border-l-2 border-primary/50 pl-3">
                    "Apareça no horário. A barra não te espera, e eu também não."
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
