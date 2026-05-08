import { Link, NavLink as RouterNavLink } from "react-router-dom";
import logoPalacio from "@/assets/Logo-Palacio-Das-Festas-B.png"

const Header = () => {
  const linkBase = "text-base font-medium transition-colors hover:text-primary";
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="container-page flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logoPalacio}
            alt="Palácio das Festas"
            className="h-24 w-auto object-contain transition-transform group-hover:scale-105"
          />

          <div className="leading-tight">
            <div className="font-display font-bold text-primary text-[18px] md:text-[20px]">
              Palácio das Festas
            </div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              O seu mundo encantado · Carreiras
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <RouterNavLink
            to="/"
            end
            className={({ isActive }) => `${linkBase} ${isActive ? "text-primary" : "text-foreground/70"}`}
          >
            Trabalhe Conosco
          </RouterNavLink>
          <RouterNavLink
            to="/vagas"
            className={({ isActive }) => `${linkBase} ${isActive ? "text-primary" : "text-foreground/70"}`}
          >
            Vagas
          </RouterNavLink>
        </nav>

      </div>
    </header>
  );
};

export default Header;
