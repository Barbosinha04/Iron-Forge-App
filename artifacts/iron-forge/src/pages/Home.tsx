import { motion } from "framer-motion";
import { Link } from "wouter";
import { Dumbbell, Activity, Flame, Target, ArrowRight, CheckCircle2, Award, GraduationCap, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImg from "@/assets/hero-bg.png";
import textureImg from "@/assets/bg-texture.png";

const FAQ_ITEMS = [
  {
    q: "Como funcionam os planos?",
    a: "Cada plano é um ciclo mensal de periodização. Você recebe um treino estruturado, ajustes semanais de carga baseados nos seus check-ins e acesso direto ao trainer pelo canal definido no seu plano (app, WhatsApp ou presencial). Nada é genérico — todo programa é montado a partir da sua avaliação inicial e dos seus objetivos.",
  },
  {
    q: "Posso cancelar a qualquer momento?",
    a: "Sim. Não trabalhamos com fidelidade. Você paga mês a mês e pode encerrar quando quiser, sem multa. Mas seja honesto consigo mesmo: resultado real exige no mínimo 12 semanas de trabalho consistente. Quem desiste no meio do ciclo não chega a colher o que plantou.",
  },
  {
    q: "Os treinos são presenciais ou online?",
    a: "Os dois. O plano Online Pro entrega periodização completa via app com análise de vídeos. O plano Presencial + Online combina sessões na academia com programação completa para os outros dias. O Presencial VIP é acompanhamento total, lado a lado em cada série. Você escolhe a intensidade.",
  },
  {
    q: "Preciso já ter experiência para treinar aqui?",
    a: "Não. Atendemos desde iniciantes sérios até atletas avançados em preparação para competição. O que pesa não é seu nível atual — é a sua disposição em treinar com método e consistência. Iniciante comprometido evolui mais rápido do que avançado relapso.",
  },
  {
    q: "Como funciona a avaliação inicial?",
    a: "É uma sessão de 60 minutos onde mapeamos histórico de treino, lesões, mobilidade, padrões de movimento e objetivos. Você sai dela com um diagnóstico claro de prioridades e o programa para os próximos 30 dias já alinhado.",
  },
  {
    q: "O que está incluso na consultoria nutricional?",
    a: "A nutrição não é parte dos planos base — atuamos exclusivamente com treino. Quando necessário, encaminhamos para nutricionistas parceiros que entendem a demanda de quem treina pesado e trabalham em sintonia com a periodização do seu programa.",
  },
];

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img 
            src={heroImg} 
            alt="Iron Forge Gym" 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center md:items-start text-center md:text-left pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary border border-border mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Forja de Resultados</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-6">
              O Treino é <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                Ofício.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 font-medium">
              Apenas disciplina brutal e métodos validados. Para quem não busca atalhos, mas resultados inegáveis através de trabalho duro.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/agendar">
                <Button size="lg" className="h-14 px-8 bg-primary text-primary-foreground font-display text-lg uppercase tracking-widest clip-diagonal hover:bg-primary/90 transition-all duration-300 w-full sm:w-auto">
                  Agendar Avaliação <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#planos">
                <Button variant="outline" size="lg" className="h-14 px-8 font-display text-lg uppercase tracking-widest border-border hover:bg-secondary w-full sm:w-auto">
                  Ver Planos
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Descer</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
        </div>
      </section>

      {/* Specialties */}
      <section id="especialidades" className="py-24 bg-background scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-wide">Especialidades</h2>
              <div className="w-20 h-2 bg-primary mt-4"></div>
            </div>
            <p className="text-muted-foreground max-w-md mt-6 md:mt-0 text-right hidden md:block">
              Foco em modalidades que exigem máxima dedicação e entregam máximo retorno. Sem firulas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Hipertrofia", icon: <Dumbbell className="w-10 h-10" />, desc: "Construção muscular máxima com periodização científica." },
              { title: "Powerlifting", icon: <Target className="w-10 h-10" />, desc: "Foco absoluto no aumento de carga nos levantamentos básicos." },
              { title: "Condicionamento", icon: <Activity className="w-10 h-10" />, desc: "Resistência cardiovascular para suportar treinos insanos." },
              { title: "CrossFit", icon: <Flame className="w-10 h-10" />, desc: "Preparação GPP com técnica impecável e alta intensidade." }
            ].map((spec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card className="bg-card border-border hover:border-primary/50 transition-colors group h-full clip-diagonal">
                  <CardContent className="p-8 flex flex-col items-start">
                    <div className="p-4 bg-secondary text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                      {spec.icon}
                    </div>
                    <h3 className="text-2xl font-display font-bold uppercase tracking-wider mb-3">{spec.title}</h3>
                    <p className="text-muted-foreground">{spec.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre o Trainer */}
      <section id="sobre" className="py-24 relative overflow-hidden bg-black scroll-mt-20">
        <div className="absolute inset-0 opacity-20">
          <img src={textureImg} alt="Texture" className="w-full h-full object-cover" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-xs font-display uppercase tracking-[0.3em] text-primary mb-4 border-b border-primary/40 pb-2">
                Sobre o Trainer
              </span>
              <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight leading-[0.9] mb-8">
                SUOR, FERRO <br/>E <span className="text-primary">SILÊNCIO.</span>
              </h2>
              <div className="space-y-5 text-lg text-muted-foreground">
                <p>
                  Sou Rafael Vidal — personal trainer há mais de uma década, especialista em Fisiologia do Exercício e em preparação para esportes de força. Comecei treinando atletas amadores num galpão sem ar-condicionado e nunca esqueci o que aquele lugar me ensinou: <span className="text-foreground">resultado se constrói repetição por repetição, não com atalho.</span>
                </p>
                <p>
                  A maioria das pessoas vai para a academia para se sentir bem. Aqui nós vamos para sermos forjados sob pressão. Se você procura treinos fofos, conversa durante o descanso e exercícios que inventaram no Instagram ontem, este não é o lugar.
                </p>
                <p className="text-foreground font-medium border-l-2 border-primary pl-4">
                  O que entrego: periodização real, progressão de carga calculada e cobrança honesta. Agachamento, terra, supino, desenvolvimento. Tudo medido. Tudo ajustado.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
                <div className="border border-border bg-card/40 p-4">
                  <Award className="w-5 h-5 text-primary mb-2" />
                  <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">CREF Ativo</span>
                  <span className="block text-sm font-bold text-foreground">023456-G/SP</span>
                </div>
                <div className="border border-border bg-card/40 p-4">
                  <GraduationCap className="w-5 h-5 text-primary mb-2" />
                  <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Pós-graduação</span>
                  <span className="block text-sm font-bold text-foreground">Fisiologia do Exercício</span>
                </div>
                <div className="border border-border bg-card/40 p-4">
                  <Clock className="w-5 h-5 text-primary mb-2" />
                  <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Experiência</span>
                  <span className="block text-sm font-bold text-foreground">+ de 12 anos</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-6 border border-border flex flex-col justify-center items-center text-center clip-diagonal">
                <span className="text-5xl font-display font-bold text-primary mb-2">12+</span>
                <span className="text-sm uppercase tracking-widest text-muted-foreground">Anos de Ferro</span>
              </div>
              <div className="bg-card p-6 border border-border flex flex-col justify-center items-center text-center clip-diagonal translate-y-8">
                <span className="text-5xl font-display font-bold text-primary mb-2">300+</span>
                <span className="text-sm uppercase tracking-widest text-muted-foreground">Atletas Forjados</span>
              </div>
              <div className="bg-card p-6 border border-border flex flex-col justify-center items-center text-center clip-diagonal">
                <span className="text-5xl font-display font-bold text-primary mb-2">3</span>
                <span className="text-sm uppercase tracking-widest text-muted-foreground">Títulos Nacionais</span>
              </div>
              <div className="bg-card p-6 border border-border flex flex-col justify-center items-center text-center clip-diagonal translate-y-8">
                <span className="text-5xl font-display font-bold text-primary mb-2">100%</span>
                <span className="text-sm uppercase tracking-widest text-muted-foreground">Comprometimento</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Plans */}
      <section id="planos" className="py-24 bg-background scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-wide mb-6">Planos de Forja</h2>
            <p className="text-xl text-muted-foreground">
              Escolha seu nível de comprometimento. Vagas limitadas para garantir foco total em cada atleta.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Plan 1 */}
            <Card className="bg-card border-border hover:border-muted-foreground transition-colors relative flex flex-col">
              <CardContent className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-display font-bold uppercase tracking-wider mb-2">Online Pro</h3>
                <p className="text-muted-foreground mb-6">Periodização mensal com suporte via app.</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold font-display text-primary">R$297</span>
                  <span className="text-muted-foreground">/mês</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Treino personalizado via app",
                    "Análise de vídeos de execução",
                    "Ajustes semanais de carga",
                    "Suporte por WhatsApp (Seg-Sex)"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/agendar">
                  <Button className="w-full bg-secondary text-foreground hover:bg-secondary/80 font-display uppercase tracking-widest">
                    Começar
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Plan 2 - Highlighted */}
            <Card className="bg-card border-primary relative flex flex-col transform md:-translate-y-4 shadow-[0_0_30px_rgba(255,100,0,0.1)] clip-diagonal">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold uppercase tracking-widest font-display">
                Mais Recomendado
              </div>
              <CardContent className="p-8 flex-1 flex flex-col pt-10">
                <h3 className="text-2xl font-display font-bold uppercase tracking-wider mb-2">Presencial + Online</h3>
                <p className="text-muted-foreground mb-6">O melhor dos dois mundos para evolução máxima.</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold font-display text-primary">R$697</span>
                  <span className="text-muted-foreground">/mês</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Treino personalizado via app",
                    "1 sessão presencial por semana",
                    "Avaliação física mensal completa",
                    "Análise de vídeos de execução",
                    "Suporte prioritário 24/7"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-medium text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/agendar">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display uppercase tracking-widest clip-diagonal">
                    Agendar Avaliação
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Plan 3 */}
            <Card className="bg-card border-border hover:border-muted-foreground transition-colors relative flex flex-col">
              <CardContent className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-display font-bold uppercase tracking-wider mb-2">Presencial VIP</h3>
                <p className="text-muted-foreground mb-6">Acompanhamento total, lado a lado em cada repetição.</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold font-display text-primary">R$1497</span>
                  <span className="text-muted-foreground">/mês</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "3 sessões presenciais por semana",
                    "Treinos complementares no app",
                    "Avaliação física quinzenal",
                    "Ajuste biomecânico imediato",
                    "Planejamento de competição"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/agendar">
                  <Button className="w-full bg-secondary text-foreground hover:bg-secondary/80 font-display uppercase tracking-widest">
                    Consultar Vagas
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-black relative overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 opacity-10">
          <img src={textureImg} alt="Texture" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-xs font-display uppercase tracking-[0.3em] text-primary mb-4 border-b border-primary/40 pb-2">
              Dúvidas Frequentes
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-wide">
              Perguntas <span className="text-primary">Diretas.</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Sem rodeios. As respostas que você precisa antes de começar.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border bg-card/40 px-6 data-[state=open]:border-primary/60 transition-colors"
              >
                <AccordionTrigger className="font-display uppercase tracking-wider text-left text-base md:text-lg hover:no-underline py-5">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjwvcmVjdD4KPHBhdGggZD0iTTAgMEw4IDhaTTAgOEw4IDBaIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSI+PC9wYXRoPgo8L3N2Zz4=')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter text-black mb-8">
            PRONTO PARA O TRABALHO?
          </h2>
          <p className="text-black/80 font-medium text-xl max-w-2xl mx-auto mb-10">
            Chega de perder tempo. Agende sua avaliação, descubra suas fraquezas e comece a construir.
          </p>
          <Link href="/agendar">
            <Button size="lg" className="h-16 px-10 bg-black text-primary hover:bg-black/90 font-display text-2xl uppercase tracking-widest clip-diagonal">
              Começar Agora
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
