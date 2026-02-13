import { Calendar } from "lucide-react";

const FloatingCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 pb-5 z-50">
      <a
        href="https://wa.me/5500000000000?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o!"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-shine relative flex items-center justify-center gap-2.5 w-full max-w-md mx-auto py-3.5 rounded-full gold-gradient text-primary-foreground font-medium text-sm tracking-wide shadow-lg hover:opacity-90 transition-opacity overflow-hidden"
      >
        <Calendar size={18} />
        Agendar Avaliação (WhatsApp)
      </a>
    </div>
  );
};

export default FloatingCTA;
