import { Instagram, Music, MapPin } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import profileImage from "@/assets/profile.webp";

const Header = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <header
      ref={ref}
      className={`flex flex-col items-center pt-12 pb-8 px-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <div className="relative mb-6">
        <div className="w-28 h-28 rounded-full border-2 border-primary p-1">
          <img
            src={profileImage}
            alt="Dra. Vitalis"
            className="w-full h-full rounded-full object-cover object-top"
          />
        </div>
      </div>

      <h1 className="text-3xl font-serif font-semibold tracking-wide text-foreground">
        Dra. Vitalis
      </h1>
      <p className="mt-2 text-sm tracking-widest uppercase text-muted-foreground">
        Biomedicina Estética & Harmonização
      </p>

      <div className="flex items-center gap-5 mt-5">
        <a href="#" aria-label="Instagram" className="text-primary hover:opacity-70 transition-opacity">
          <Instagram size={20} />
        </a>
        <a href="#" aria-label="TikTok" className="text-primary hover:opacity-70 transition-opacity">
          <Music size={20} />
        </a>
        <a href="#" aria-label="Localização" className="text-primary hover:opacity-70 transition-opacity">
          <MapPin size={20} />
        </a>
      </div>
    </header>
  );
};

export default Header;
