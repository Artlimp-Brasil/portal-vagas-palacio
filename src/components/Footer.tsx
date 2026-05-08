import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    
  <footer className="mt-24 border-t border-primary/10 bg-[#3A1A2A] text-primary-foreground/60">
      <div className="container-page py-12 md:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1.2fr_0.9fr]">
          {/* Marca */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="font-display text-lg font-bold text-primary-foreground">
              Palácio das Festas
            </div>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/60">
              Conectando talentos a oportunidades que ajudam a construir o
              mundo encantado das celebrações.
            </p>

            <a
              href="/vagas"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Cadastrar currículo
            </a>
          </div>

          {/* Navegação */}
          <div>
            <div className="mb-3 text-sm font-semibold text-primary-foreground">
              Navegação
            </div>

            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <a href="/#quem-somos" className="transition hover:text-primary-foreground">
                  Sobre
                </a>
              </li>
              <li>
                <a href="/vagas" className="transition hover:text-primary-foreground">
                  Vagas
                </a>
              </li>
              <li>
                <a href="/vagas" className="transition hover:text-primary-foreground">
                  Cadastrar currículo
                </a>
              </li>
              <li>
                <a
                  href="https://www.palaciodasfestas.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-primary-foreground"
                >
                  Site
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <div className="mb-3 text-sm font-semibold text-primary-foreground">Contato</div>

            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/50" />
                <a
                  href="mailto:rh@palaciodasfestas.com.br"
                  className="break-all transition hover:text-primary-foreground"
                >
                  rh@palaciodasfestas.com.br
                </a>
              </li>

              <li className="flex gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/50" />
                <a
                  href="https://wa.me/551938514000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-primary-foreground"
                >
                  (19) 3851 4000
                </a>
              </li>

              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/50" />
                <span>
                  Rua José Cândido Rangel, 119 - Capela, Mogi Guaçu - SP - CEP 13.845-300
                </span>
              </li>
            </ul>
          </div>

          {/* Redes sociais */}
          <div>
            <div className="mb-3 text-sm font-semibold text-primary-foreground">
              Redes sociais
            </div>

            <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap sm:items-center">
              <a
                href="https://www.instagram.com/palacio_das_festas/"
                target="_blank"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/10 bg-primary-foreground/5 text-white transition-all duration-300 hover:scale-105 hover:border-pink-500 hover:bg-pink-500"
              >
                <Instagram className="h-4 w-4" />
              </a>

              <a
                href="https://www.facebook.com/palaciodas.festas.3"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/10 bg-primary-foreground/5 text-white transition-all duration-300 hover:scale-105 hover:border-blue-600 hover:bg-blue-600"
              >
                <Facebook className="h-4 w-4" />
              </a>

              <a
                href="https://www.linkedin.com/company/pal%C3%A1ciodasfestas/"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/10 bg-primary-foreground/5 text-white transition-all duration-300 hover:scale-105 hover:border-blue-500 hover:bg-blue-500"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href="https://www.youtube.com/@palaciodasfestas654"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/10 bg-primary-foreground/5 text-white transition-all duration-300 hover:scale-105 hover:border-red-500 hover:bg-red-500"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-page flex flex-col gap-2 py-4 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} Palácio das Festas. Todos os direitos
            reservados.
          </span>

          <span>O seu mundo encantado.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;