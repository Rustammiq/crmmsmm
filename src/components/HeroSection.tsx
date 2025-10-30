
import { Button } from "@/components/ui/button";
import { HardHat, Hammer, Wrench, ArrowRight } from "lucide-react";
import TypewriterText from "./TypewriterText";
import CounterAnimation from "./CounterAnimation";
import CircularProgress from "./CircularProgress";

const HeroSection = () => {
  return (
    <section className="relative flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Blueprint grid pattern overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cdefs%3E%3Cpattern id=%22grid%22 width=%2280%22 height=%2280%22 patternUnits=%22userSpaceOnUse%22%3E%3Cpath d=%22M 80 0 L 0 0 0 80%22 fill=%22none%22 stroke=%22%23ffffff%22 stroke-width=%220.5%22 stroke-opacity=%220.1%22/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url(%23grid)%22/%3E%3C/svg%3E')] opacity-30"></div>
        
        {/* Parallax background elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl animate-pulse transform transition-transform duration-1000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl animate-pulse delay-1000 transform transition-transform duration-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-slate-500/10 rounded-full blur-xl animate-bounce transform transition-transform duration-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <HardHat className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-white/90 font-medium">AI voor de Bouw</span>
          </div>

          {/* Main headline with typewriter effect */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            <TypewriterText 
              text="Van offerte tot" 
              speed={80}
            />
            {" "}
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              oplevering
            </span>
            <br />
            alles geautomatiseerd
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-2000">
            AI-gedreven projectbeheer voor slimme bouwbedrijven. 
            Verhoog je winstmarge met{" "}
            <span className="font-bold text-orange-400">
              <CounterAnimation target={15} suffix="%" />
            </span>
            {" "}door efficiënte planning.
          </p>

          {/* CTA Buttons with staggered animation */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 animate-slide-in-left animation-delay-1000"
            >
              Start gratis proef
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20 px-8 py-6 text-lg backdrop-blur-sm transform transition-all duration-300 hover:scale-105 animate-slide-in-right animation-delay-1200"
            >
              Bekijk demo project
            </Button>
          </div>

          {/* Construction AI Illustration with enhanced animations */}
          <div className="relative max-w-md mx-auto animate-fade-in animation-delay-1500">
            <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-2xl transform transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-center gap-6">
                <div className="relative">
                  <HardHat className="w-16 h-16 text-orange-400 animate-bounce" style={{ animationDuration: '3s' }} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-500 rounded-full animate-ping"></div>
                </div>
                <div className="flex flex-col gap-2">
                  <Hammer className="w-8 h-8 text-blue-400 animate-bounce animation-delay-500" />
                  <Wrench className="w-6 h-6 text-white animate-spin" style={{ animationDuration: '4s' }} />
                </div>
                <div className="ml-4">
                  <CircularProgress progress={85} size={50} />
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="text-white/70 text-sm font-medium">Bouw-AI Actief</p>
                <p className="text-white/50 text-xs mt-1 animate-pulse">Project analyseren...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
