
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "€29",
      period: "/maand",
      description: "Perfect voor kleine bedrijven",
      features: [
        "Tot 1.000 contacts",
        "Basis leadbeheer",
        "E-mail integratie",
        "Standaard rapportage",
        "24/7 support"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "€79",
      period: "/maand",
      description: "Ideaal voor groeiende teams",
      features: [
        "Tot 10.000 contacts",
        "Geavanceerd leadbeheer",
        "AI-automatisering",
        "Predictieve analytics",
        "API toegang",
        "Priority support"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "€199",
      period: "/maand",
      description: "Voor grote organisaties",
      features: [
        "Onbeperkte contacts",
        "Volledige AI-suite",
        "Custom integraties",
        "Dedicated account manager",
        "Advanced security",
        "SLA garantie"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-orange-500">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Kies het juiste{" "}
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              plan
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Transparante prijzen zonder verborgen kosten. Start vandaag nog!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-orange-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Populairste keuze
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="text-white text-2xl mb-2">{plan.name}</CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/70">{plan.period}</span>
                </div>
                <p className="text-white/80">{plan.description}</p>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-orange-400 flex-shrink-0" />
                      <span className="text-white/90">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700' 
                      : 'bg-white/20 hover:bg-white/30 border border-white/30'
                  } text-white font-semibold py-3`}
                >
                  Start {plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
