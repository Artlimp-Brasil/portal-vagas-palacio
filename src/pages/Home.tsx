import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Search, Target, Eye, Heart, Award, TrendingUp, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroImg from "@/assets/hero-warehouse.jpg";
import teamImg from "@/assets/team-collab.jpg";
import fleetImg from "@/assets/fleet.jpg";
import storeImg from "@/assets/store.jpg";
import meetingImg from "@/assets/meeting.jpg";

const Home = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    navigate(q ? `/vagas?q=${encodeURIComponent(q)}` : "/vagas");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
          <div className="absolute inset-0 opacity-25">
            <img
              src={heroImg}
              alt=""
              className="w-full h-full object-cover"
              width={1920}
              height={1080}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-primary-deep/95 via-primary-deep/80 to-primary-deep/40" />

          <div className="container-page relative px-5 py-16 sm:py-20 md:py-28 lg:py-36">
            <div className="max-w-3xl animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-widest border border-primary-foreground/20">
                <Award className="h-3.5 w-3.5" />
                Trabalhe Conosco
              </span>

              <h1 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight md:leading-[1.05]">
                Faça parte do{" "}
                <span className="text-primary-glow">mundo encantado</span> do Palácio das Festas.
              </h1>

              <p className="mt-5 text-base sm:text-lg md:text-xl text-primary-foreground/85 max-w-2xl leading-relaxed">
                Desde 1994, transformamos comemorações em experiências especiais. Agora, queremos pessoas que compartilhem da nossa dedicação, alegria e vontade de crescer para construir essa história com a gente.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto h-12 px-6 sm:px-8 bg-primary-foreground text-primary-deep hover:bg-primary-foreground/90 font-semibold"
                >
                  <Link to="/vagas">
                    Ver vagas disponíveis
                    <ArrowRight className="ml-1 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-12 px-6 sm:px-8 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <a href="#quem-somos">Conhecer a empresa</a>
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-1 min-[420px]:grid-cols-3 gap-5 sm:gap-6 max-w-xl">
                {[
                  { v: "1994", l: "ano de fundação" },
                  { v: "+17.000", l: "itens no portfólio" },
                  { v: "+100", l: "colaboradores" },
                ].map((s) => (
                  <div key={s.l} className="text-center min-[420px]:text-left">
                    <div className="font-display text-3xl sm:text-4xl font-bold text-primary-glow">
                      {s.v}
                    </div>
                    <div className="text-xs sm:text-sm text-primary-foreground/70 mt-1">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <section className="py-20 md:py-28">
          <div className="container-page">
            <SectionTitle
              eyebrow="Nosso ambiente"
              title="Onde a sua história pode acontecer"
              description="Conheça os bastidores da Palácio das Festas: estrutura moderna, time engajado e operação que abraça o Brasil."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-4 md:grid-rows-2 md:h-[520px]">
              <div className="md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden shadow-card group">
                <img src={teamImg} alt="Time da Palácio das Festas em colaboração" loading="lazy" width={1280} height={896}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-card group">
                <img src={fleetImg} alt="Centro de distribuição Palácio das Festas" loading="lazy" width={1280} height={896}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-card group">
                <img src={storeImg} alt="Loja física especializada" loading="lazy" width={1280} height={896}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="md:col-span-2 rounded-2xl overflow-hidden shadow-card group">
                <img src={meetingImg} alt="Reunião com cliente" loading="lazy" width={1280} height={896}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
          </div>
        </section>

        {/* QUEM SOMOS */}
        <section id="quem-somos" className="py-20 md:py-28 bg-gradient-soft">
          <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionTitle
                eyebrow="Quem somos"
                title="Desde 1994, encantando comemorações por todo o Brasil."
                description="Nascido do sonho da família Costa em Mogi Guaçu, o Palácio das Festas se tornou referência nacional em festas, decoração, confeitaria, descartáveis e embalagens. Com loja física de mais de 3.200 m², centros de distribuição, e-commerce próprio e presença em marketplaces, atendemos famílias, empresas e profissionais com variedade, inovação e atendimento próximo."
              />
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {[
                  { icon: TrendingUp, t: "Tradição familiar", d: "Mais de 30 anos transformando celebrações." },
                  { icon: Users, t: "Times encantadores", d: "Mais de 100 colaboradores que vivem a nossa cultura." },
                ].map((item) => (
                  <div key={item.t} className="rounded-xl border border-border bg-card p-5 shadow-card">
                    <item.icon className="h-6 w-6 text-primary mb-3" />
                    <div className="font-semibold">{item.t}</div>
                    <div className="text-sm text-muted-foreground mt-1">{item.d}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-2xl rounded-3xl" />
              <img
                src={heroImg}
                alt="Centro de distribuição Palácio das Festas"
                loading="lazy"
                width={1920}
                height={1080}
                className="relative rounded-3xl shadow-elevated w-full"
              />
            </div>
          </div>
        </section>

        {/* MISSÃO VISÃO VALORES */}
        <section className="py-20 md:py-28">
          <div className="container-page">
            <SectionTitle
              eyebrow="Nosso propósito"
              title="Missão, Visão e Valores"
              description="O que nos guia todos os dias na construção de relacionamentos fortes e duradouros."
              align="center"
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Target,
                  title: "Missão",
                  text: "Transformar cada comemoração em uma experiência única, por meio de um portfólio completo que une variedade, praticidade e qualidade em artigos de festa, decoração, descartáveis e embalagens. Atender famílias, empresas e profissionais com excelência, construindo relações sólidas, duradouras e memoráveis.",
                },
                {
                  icon: Eye,
                  title: "Visão",
                  text: "Ser a principal referência nacional em soluções para festas, celebrações e eventos, destacando-se pela excelência em estrutura, inovação contínua e atendimento próximo, aliando a solidez de uma tradição familiar à evolução constante nos canais digitais, e-commerce e marketplaces.",
                },
                {
                  icon: Heart,
                  title: "Valores",
                  text: "Atuamos com fé e integridade como base das nossas decisões, valorizando o trabalho em equipe e a colaboração. Buscamos encantar o cliente em cada experiência, com foco em resultados alcançados de forma responsável. Somos movidos pela inovação e pela melhoria contínua, com dedicação e disciplina em nossas ações, sempre respeitando e promovendo a diversidade.",
                },
              ].map((c) => (
                <div key={c.title} className="rounded-2xl border border-border bg-card p-8 shadow-card hover:shadow-elevated transition-shadow">
                  <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-glow">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">{c.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BUSCA */}
        <section className="py-20 md:py-28 bg-gradient-hero text-primary-foreground relative overflow-hidden">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary-glow/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="container-page relative">
            <div className="max-w-2xl mx-auto text-scenter">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Carreiras</span>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold leading-tight">
                Encontre sua próxima oportunidade.
              </h2>
              <p className="mt-4 text-primary-foreground/80 md:text-lg">
                Busque por cargo, área ou cidade — e dê o próximo passo na sua carreira com a gente.
              </p>
              <form onSubmit={onSearch} className="mt-8 flex flex-col sm:flex-row gap-2 max-w-xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cargo, área ou localidade..."
                    className="h-12 pl-11 bg-card text-foreground border-0 rounded-full"
                  />
                </div>
                <Button type="submit" className="h-12 px-7 rounded-full bg-primary-foreground text-primary-deep hover:bg-primary-foreground/90 font-semibold">
                  Buscar vagas
                </Button>
              </form>
              <div className="mt-8">
                <Link to="/vagas" className="inline-flex items-center gap-1 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Ver todas as vagas <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
