import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format, addDays, startOfToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useLocation } from "wouter";
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Target,
  Mail,
  ChevronRight,
  ArrowLeft,
  CheckCircle,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { useCreateAppointment } from "@workspace/api-client-react";

const TIME_SLOTS = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

export function Agendar() {
  const [step, setStep] = useState(1);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [date, setDate] = useState<Date | undefined>(undefined);
  const [timeSlot, setTimeSlot] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    objetivo: "",
    experiencia: "",
  });

  const createAppointment = useCreateAppointment({
    mutation: {
      onSuccess: (created) => {
        try {
          window.localStorage.setItem("ironforge:lastEmail", created.email);
        } catch {
          // ignore storage errors
        }
        toast({
          title: "Treino agendado",
          description: `Confirmado para ${format(new Date(created.dataTreino + "T00:00:00"), "dd 'de' MMMM", { locale: ptBR })} às ${created.horaTreino}.`,
        });
        setStep(3);
      },
      onError: (err) => {
        toast({
          variant: "destructive",
          title: "Não foi possível agendar",
          description:
            err instanceof Error
              ? err.message
              : "Tente novamente em alguns instantes.",
        });
      },
    },
  });

  const isEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

  const handleDateSelect = (newDate: Date | undefined) => {
    if (newDate) {
      setDate(newDate);
      setTimeSlot(null);
    }
  };

  const handleNext = () => {
    if (step === 1 && date && timeSlot) setStep(2);
  };

  const handleBack = () => {
    if (step > 1 && step !== 3) setStep(step - 1);
  };

  const handleSubmit = () => {
    if (!date || !timeSlot) return;
    createAppointment.mutate({
      data: {
        nomeAluno: formData.nome,
        email: formData.email,
        dataTreino: format(date, "yyyy-MM-dd"),
        horaTreino: timeSlot,
        objetivo: formData.objetivo,
        experiencia: formData.experiencia,
      },
    });
  };

  const canSubmit =
    formData.nome.trim().length > 0 &&
    isEmail(formData.email) &&
    formData.objetivo.length > 0 &&
    formData.experiencia.length > 0 &&
    !createAppointment.isPending;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl min-h-[80vh] flex flex-col">
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-wider mb-4">
          Agendar Avaliação
        </h1>

        <div className="flex items-center justify-center max-w-md mx-auto mt-8">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? "bg-primary text-black" : "bg-secondary text-muted-foreground"}`}
          >
            1
          </div>
          <div
            className={`flex-1 h-1 ${step >= 2 ? "bg-primary" : "bg-secondary"}`}
          ></div>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? "bg-primary text-black" : "bg-secondary text-muted-foreground"}`}
          >
            2
          </div>
          <div
            className={`flex-1 h-1 ${step >= 3 ? "bg-primary" : "bg-secondary"}`}
          ></div>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 3 ? "bg-primary text-black" : "bg-secondary text-muted-foreground"}`}
          >
            3
          </div>
        </div>
        <div className="flex justify-between max-w-md mx-auto mt-2 text-sm text-muted-foreground uppercase font-display tracking-widest">
          <span className={step >= 1 ? "text-primary" : ""}>Data/Hora</span>
          <span className={step >= 2 ? "text-primary" : ""}>Detalhes</span>
          <span className={step >= 3 ? "text-primary" : ""}>Confirmação</span>
        </div>
      </div>

      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <Card className="bg-card border-border clip-diagonal-hover">
                <CardHeader>
                  <CardTitle className="font-display tracking-wide uppercase flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-primary" /> Escolha a Data
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleDateSelect}
                    locale={ptBR}
                    disabled={(d) =>
                      d < startOfToday() ||
                      d > addDays(new Date(), 30) ||
                      d.getDay() === 0
                    }
                    className="rounded-md border border-border"
                  />
                </CardContent>
              </Card>

              <Card
                className={`bg-card border-border transition-all ${!date ? "opacity-50 pointer-events-none" : ""}`}
              >
                <CardHeader>
                  <CardTitle className="font-display tracking-wide uppercase flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" /> Horários Disponíveis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {!date ? (
                    <div className="h-full flex items-center justify-center text-muted-foreground py-12">
                      Selecione uma data primeiro
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-3">
                      {TIME_SLOTS.map((time) => (
                        <Button
                          key={time}
                          variant={timeSlot === time ? "default" : "outline"}
                          className={`hover:border-primary ${
                            timeSlot === time
                              ? "bg-primary text-black clip-diagonal"
                              : "border-border text-foreground"
                          }`}
                          onClick={() => setTimeSlot(time)}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="col-span-1 md:col-span-2 flex justify-end mt-4">
                <Button
                  size="lg"
                  onClick={handleNext}
                  disabled={!date || !timeSlot}
                  className="bg-primary text-black font-display uppercase tracking-widest clip-diagonal hover:bg-primary/90"
                >
                  Continuar <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto w-full"
            >
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="font-display tracking-wide uppercase flex items-center gap-2 text-2xl">
                    <User className="w-6 h-6 text-primary" /> Detalhes do Atleta
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="space-y-2">
                    <Label htmlFor="nome" className="uppercase font-display tracking-wider">
                      Nome Completo
                    </Label>
                    <Input
                      id="nome"
                      placeholder="Guerreiro da Forja"
                      value={formData.nome}
                      onChange={(e) =>
                        setFormData({ ...formData, nome: e.target.value })
                      }
                      className="bg-background border-border h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="uppercase font-display tracking-wider flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4 text-primary" /> E-mail
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-background border-border h-12"
                    />
                    <p className="text-xs text-muted-foreground">
                      Usamos o seu e-mail para identificar seus agendamentos no painel.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="objetivo"
                      className="uppercase font-display tracking-wider"
                    >
                      Objetivo Principal
                    </Label>
                    <Select
                      value={formData.objetivo}
                      onValueChange={(val) =>
                        setFormData({ ...formData, objetivo: val })
                      }
                    >
                      <SelectTrigger className="bg-background border-border h-12">
                        <SelectValue placeholder="Selecione seu alvo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hipertrofia">Hipertrofia Extrema</SelectItem>
                        <SelectItem value="powerlifting">Powerlifting / Força</SelectItem>
                        <SelectItem value="emagrecimento">Secagem / Definição</SelectItem>
                        <SelectItem value="condicionamento">Condicionamento GPP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <Label className="uppercase font-display tracking-wider flex items-center gap-2">
                      <Target className="w-4 h-4 text-primary" /> Nível de Experiência
                    </Label>
                    <RadioGroup
                      value={formData.experiencia}
                      onValueChange={(val) =>
                        setFormData({ ...formData, experiencia: val })
                      }
                      className="flex flex-col space-y-3"
                    >
                      <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:border-primary/50 transition-colors">
                        <RadioGroupItem value="iniciante" id="iniciante" className="text-primary" />
                        <Label htmlFor="iniciante" className="flex-1 cursor-pointer">
                          <span className="block font-bold">Iniciante</span>
                          <span className="text-sm text-muted-foreground">
                            Menos de 1 ano de treino consistente
                          </span>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:border-primary/50 transition-colors">
                        <RadioGroupItem
                          value="intermediario"
                          id="intermediario"
                          className="text-primary"
                        />
                        <Label htmlFor="intermediario" className="flex-1 cursor-pointer">
                          <span className="block font-bold">Intermediário</span>
                          <span className="text-sm text-muted-foreground">
                            1-3 anos de treino, estagnado nos resultados
                          </span>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:border-primary/50 transition-colors">
                        <RadioGroupItem value="avancado" id="avancado" className="text-primary" />
                        <Label htmlFor="avancado" className="flex-1 cursor-pointer">
                          <span className="block font-bold">Avançado</span>
                          <span className="text-sm text-muted-foreground">
                            +3 anos, busca lapidação e performance máxima
                          </span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleBack}
                  disabled={createAppointment.isPending}
                  className="border-border hover:bg-secondary font-display uppercase tracking-widest"
                >
                  <ArrowLeft className="mr-2 w-5 h-5" /> Voltar
                </Button>
                <Button
                  size="lg"
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className="bg-primary text-black font-display uppercase tracking-widest clip-diagonal hover:bg-primary/90"
                >
                  {createAppointment.isPending ? (
                    <>
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" /> Agendando...
                    </>
                  ) : (
                    <>
                      Confirmar Agendamento <ChevronRight className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto w-full text-center"
            >
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-primary" />
                </div>
              </div>

              <h2 className="text-3xl font-display font-bold uppercase tracking-wider mb-2">
                Avaliação Confirmada
              </h2>
              <p className="text-muted-foreground mb-8">
                Prepare-se. Não haverá treino fofo.
              </p>

              <Card className="bg-card border-border text-left mb-8">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">
                        Atleta
                      </span>
                      <p className="font-bold text-lg">{formData.nome}</p>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">
                        Data / Hora
                      </span>
                      <p className="font-bold text-lg text-primary">
                        {date && format(date, "dd 'de' MMMM", { locale: ptBR })} às {timeSlot}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">
                        Foco
                      </span>
                      <p className="font-bold capitalize">{formData.objetivo}</p>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">
                        Nível
                      </span>
                      <p className="font-bold capitalize">{formData.experiencia}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                size="lg"
                onClick={() => setLocation("/dashboard")}
                className="w-full bg-primary text-black font-display text-xl h-16 uppercase tracking-widest clip-diagonal hover:bg-primary/90"
              >
                Entrar no Dashboard
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
