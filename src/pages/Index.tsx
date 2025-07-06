import ExcuseGenerator from "@/components/ExcuseGenerator";
import { Badge } from "@/components/ui/badge";
import { Zap, Shield, Lightbulb } from "lucide-react";
import heroImage from "@/assets/hero-escape.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge variant="secondary" className="text-sm font-medium">
              <Zap className="w-3 h-3 mr-1" />
              Emergency Excuse Generator
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent leading-tight">
              Get Me Outta This
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Stuck in an awkward situation? Need a believable excuse fast? 
              We've got your back with creative, realistic excuses for any scenario.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-primary" />
                Believable excuses
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Lightbulb className="w-4 h-4 text-primary" />
                Creative solutions
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Zap className="w-4 h-4 text-primary" />
                Instant results
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main App */}
      <div className="container mx-auto px-4 pb-16">
        <ExcuseGenerator />
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Remember: Use these excuses responsibly and sparingly. 
            <br className="hidden sm:inline" />
            Sometimes the truth is the best policy!
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
