import Header from "@/components/Header";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import TreatmentsGrid from "@/components/TreatmentsGrid";
import ClinicInfo from "@/components/ClinicInfo";
import FloatingCTA from "@/components/FloatingCTA";
import glamourVideo from "@/assets/glamourbackgroundremaster.mp4";

const Index = () => {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* Background Video */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={glamourVideo} type="video/mp4" />
        </video>
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-background/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto pb-24">
        <Header />
        <BeforeAfterSlider />
        <TreatmentsGrid />
        <ClinicInfo />
        <FloatingCTA />
      </div>
    </main>
  );
};

export default Index;
