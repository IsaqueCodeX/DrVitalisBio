import { Sparkles, Smile, Activity, ArrowUp } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const treatments = [
  { icon: Sparkles, label: "Botox", description: "Suavização de linhas" },
  { icon: Smile, label: "Preenchimento Labial", description: "Volume e contorno" },
  { icon: Activity, label: "Bioestimuladores", description: "Colágeno natural" },
  { icon: ArrowUp, label: "Fios de Sustentação", description: "Lifting sem cirurgia" },
];

const TreatmentsGrid = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`px-6 pb-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <h2 className="text-xl font-serif font-semibold text-center text-foreground mb-6">
        Tratamentos Exclusivos
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {treatments.map(({ icon: Icon, label, description }) => (
          <div
            key={label}
            className="group bg-card border border-border rounded-2xl p-5 text-center transition-all duration-300 hover:shadow-md hover:border-primary/40"
          >
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary mb-3 group-hover:bg-primary/10 transition-colors">
              <Icon size={20} className="text-primary" />
            </div>
            <h3 className="font-serif text-sm font-semibold text-foreground leading-tight">
              {label}
            </h3>
            <p className="text-[11px] text-muted-foreground mt-1">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TreatmentsGrid;
