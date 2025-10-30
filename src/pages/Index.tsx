
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-orange-500 relative overflow-hidden">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-blue-900/50 to-orange-500/40"></div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.03%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <HeroSection />
        
        {/* Additional content sections */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Statistics section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">500+</div>
                <div className="text-white/80">Bouwprojecten voltooid</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">40%</div>
                <div className="text-white/80">Snellere projectafhandeling</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">15%</div>
                <div className="text-white/80">Hogere winstmarge</div>
              </div>
            </div>

            {/* How it works section */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Zo werkt onze bouw-AI
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto mb-12">
                Van eerste offerte tot oplevering - onze AI automatiseert het hele bouwproces. 
                Verhoog je winstmarge door slimme planning en efficiënte resource allocatie.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8">
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">1</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">Projecten Scannen</h3>
                  <p className="text-white/80">
                    Automatische lead kwalificatie en haalbaarheidscheck. 
                    Onze AI analyseert projecteisen en schat realistische timelines in.
                  </p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8">
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">2</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">Offertes Genereren</h3>
                  <p className="text-white/80">
                    AI-gedreven materiaalberekening en pricing. Automatische kostprijsberekening 
                    gebaseerd op actuele marktprijzen en historische data.
                  </p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8">
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">3</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">Planning Optimaliseren</h3>
                  <p className="text-white/80">
                    Resource planning en timeline management. Optimale inzet van personeel, 
                    materialen en machines voor maximale efficiency.
                  </p>
                </div>
              </div>
            </div>

            {/* Construction Features section */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Speciaal voor de bouw
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-lg">📐</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Materiaalcalculator</h3>
                  <p className="text-white/70 text-sm">
                    Automatische berekening van benodigde materialen per project
                  </p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-lg">📋</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Planningsboard</h3>
                  <p className="text-white/70 text-sm">
                    Visueel overzicht van alle lopende projecten en deadlines
                  </p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-lg">💰</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Kostentracking</h3>
                  <p className="text-white/70 text-sm">
                    Real-time inzicht in projectkosten en winstmarges
                  </p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-lg">🚚</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Leverancier Management</h3>
                  <p className="text-white/70 text-sm">
                    Geïntegreerd systeem voor leverancier communicatie en orders
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonial section */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <div className="text-2xl text-white/90 mb-6 italic">
                "Sinds we AI CRM gebruiken zijn onze projecten 40% sneller afgerond. 
                De automatische materiaalberekening alleen al bespaart ons 10 uur per week."
              </div>
              <div className="text-white font-semibold">Jan van der Berg</div>
              <div className="text-white/70">Directeur, Bouwbedrijf Van der Berg</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
