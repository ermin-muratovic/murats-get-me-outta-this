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
      <footer className="border-t border-border/50 py-12">
        <div className="container mx-auto px-4">
          {/* Creator Info */}
          <div className="text-center space-y-6 max-w-3xl mx-auto mb-8">
            <div className="space-y-4">
              <p className="text-lg font-medium text-foreground">👋 Hey, I'm Ermin Muratović</p>
              <p className="text-base text-muted-foreground">
                🧠 Entrepreneur | 💻 Software Engineer | 📊 Business & Finance Advisor
              </p>
              <p className="text-base text-muted-foreground">
                ✍️ Creator | 👨‍🏫 Teacher | 🕌 Muslim
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                I'm building tools, stories, and side projects — from tech with impact to quirky experiments like the "Get Me Outta This" App 😄
              </p>
              <p className="text-base text-muted-foreground">
                If any of this made you think, smile, or helped in any way — <a href="https://buymeacoffee.com/wbrlkiz" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-smooth underline">consider buying me a coffee</a>.
              </p>
              <p className="text-base font-medium text-foreground">
                Every ☕ fuels the next idea.
              </p>
              <p className="text-sm text-muted-foreground">
                🌍 From: 🇧🇦 ZV | 🇦🇹 VI | 🇩🇪 BOT | 🇵🇹 LX
              </p>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <p className="text-base text-muted-foreground">You can find me on</p>
              <div className="flex justify-center gap-4">
                <a 
                  href="https://linkedin.com/in/ermin-muratovic" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-smooth"
                >
                  <i className="fab fa-linkedin fa-lg"></i>
                </a>
                <a 
                  href="https://twitter.com/erminm" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-smooth"
                >
                  <i className="fab fa-twitter fa-lg"></i>
                </a>
                <a 
                  href="https://www.instagram.com/erminmurat/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-smooth"
                >
                  <i className="fab fa-instagram fa-lg"></i>
                </a>
                <a 
                  href="https://github.com/ermin-muratovic" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-smooth"
                >
                  <i className="fab fa-github fa-lg"></i>
                </a>
              </div>
            </div>

            {/* Buy Me A Coffee Button */}
            <script type="text/javascript" src="https://cdnjs.buymeacoffee.com/1.0.0/button.prod.min.js" data-name="bmc-button" data-slug="WbrlKiz" data-color="#FF5F5F" data-emoji="☕"  data-font="Cookie" data-text="Buy me a coffee" data-outline-color="#000000" data-font-color="#ffffff" data-coffee-color="#FFDD00" ></script>
            <a href="https://www.buymeacoffee.com/WbrlKiz" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-red.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" /></a>
          </div>

          {/* Disclaimer */}
          <div className="text-center pt-8 border-t border-border/30">
            <p className="text-sm text-muted-foreground">
              Remember: Use these excuses responsibly and sparingly. 
              <br className="hidden sm:inline" />
              Sometimes the truth is the best policy!
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
