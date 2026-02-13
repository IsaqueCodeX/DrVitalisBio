import { MapPin, Clock, Phone } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ClinicInfo = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`px-6 pb-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <h2 className="text-xl font-serif font-semibold text-center text-foreground mb-6">
        Nossa Clínica
      </h2>

      <div className="space-y-4 mb-6">
        <div className="flex items-start gap-3 bg-card border border-border rounded-2xl p-4">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary shrink-0">
            <MapPin size={18} className="text-primary" />
          </div>
          <div>
            <h3 className="font-serif text-sm font-semibold text-foreground">Endereço</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Av. Paulista, 1578 – Sala 1204<br />
              Bela Vista, São Paulo – SP
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-card border border-border rounded-2xl p-4">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary shrink-0">
            <Clock size={18} className="text-primary" />
          </div>
          <div>
            <h3 className="font-serif text-sm font-semibold text-foreground">Horário</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Seg – Sex: 9h às 19h<br />
              Sáb: 9h às 14h
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-card border border-border rounded-2xl p-4">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary shrink-0">
            <Phone size={18} className="text-primary" />
          </div>
          <div>
            <h3 className="font-serif text-sm font-semibold text-foreground">Telefone</h3>
            <p className="text-xs text-muted-foreground mt-0.5">(11) 99999-0000</p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default ClinicInfo;
