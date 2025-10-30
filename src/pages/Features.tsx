
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Zap, BarChart3, Brain, MessageSquare, Target } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Users,
      title: "Leadbeheer",
      description: "Organiseer en volg al je leads automatisch. Nooit meer een kans mislopen met slimme lead-scoring.",
    },
    {
      icon: Zap,
      title: "Automatische opvolging",
      description: "Slimme AI zorgt voor tijdige follow-ups en personaliseerde communicatie op het juiste moment.",
    },
    {
      icon: BarChart3,
      title: "Ingebouwde AI-analyse",
      description: "Krijg diepgaande inzichten in je sales performance en klantgedrag met real-time analytics.",
    },
    {
      icon: Brain,
      title: "AI Assistant",
      description: "Je persoonlijke AI-assistent helpt bij het optimaliseren van je sales proces en strategie.",
    },
    {
      icon: MessageSquare,
      title: "Slimme Communicatie",
      description: "Automatische e-mail templates en chatbot integratie voor 24/7 klantondersteuning.",
    },
    {
      icon: Target,
      title: "Predictieve Analytics",
      description: "Voorspel welke leads het meest waarschijnlijk zullen converteren met machine learning.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-orange-500">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Krachtige Features voor{" "}
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              Slimme Sales
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Ontdek hoe onze AI-gestuurde functies je sales proces revolutioneren
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 group">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-white text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
