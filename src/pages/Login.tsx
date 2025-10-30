
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-orange-500">
      <Header />
      
      <div className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        <Card className="w-full max-w-md bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-white">Welkom terug</CardTitle>
            <p className="text-white/80">Log in op je AI CRM account</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">E-mailadres</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="je@email.com"
                className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Wachtwoord</Label>
              <Input 
                id="password" 
                type="password"
                className="bg-white/20 border-white/30 text-white"
              />
            </div>
            
            <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold">
              Inloggen
            </Button>
            
            <div className="text-center">
              <a href="#" className="text-white/80 hover:text-white text-sm">
                Wachtwoord vergeten?
              </a>
            </div>
            
            <div className="text-center">
              <span className="text-white/80 text-sm">Nog geen account? </span>
              <a href="#" className="text-orange-400 hover:text-orange-300 text-sm font-semibold">
                Registreer hier
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
