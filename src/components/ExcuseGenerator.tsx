import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, RefreshCw, Trophy, Phone, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const EXAMPLE_PROBLEMS = [
  "Awkward family dinner",
  "Boring work meeting",
  "Bad date",
  "Social event I don't want to attend",
  "Helping someone move",
  "Going to the gym"
];

const getLevelFromPoints = (points: number) => {
  if (points >= 20) return 3;
  if (points >= 5) return 2;
  return 1;
};

const getPointsToNextLevel = (points: number) => {
  if (points < 5) return 5 - points;
  if (points < 20) return 20 - points;
  return 0; // Max level reached
};

const getNextLevelUnlock = (level: number) => {
  if (level === 1) return "Ridiculous excuses";
  if (level === 2) return "Outrageous excuses";
  return "Max level reached!";
};

const getAvailableTones = (level: number) => {
  const tones = [
    { value: "realistic", label: "Realistic" },
    { value: "funny", label: "Funny" },
    { value: "polite", label: "Polite" },
    { value: "passive-aggressive", label: "Passive-aggressive" }
  ];
  
  if (level >= 2) {
    tones.push({ value: "ridiculous", label: "Ridiculous" });
  }
  
  if (level >= 3) {
    tones.push({ value: "outrageous", label: "Outrageous" });
  }
  
  return tones;
};

export default function ExcuseGenerator() {
  const [problem, setProblem] = useState("");
  const [tone, setTone] = useState("realistic");
  const [excuse, setExcuse] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [error, setError] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const savedPoints = parseInt(localStorage.getItem("excuse-points") || "0");
    setPoints(savedPoints);
    setLevel(getLevelFromPoints(savedPoints));
  }, []);

  const updatePoints = () => {
    const newPoints = points + 1;
    setPoints(newPoints);
    setLevel(getLevelFromPoints(newPoints));
    localStorage.setItem("excuse-points", newPoints.toString());
    
    if (newPoints === 5) {
      toast({
        title: "Level up! 🎉",
        description: "You've reached level 2! Ridiculous excuses unlocked.",
      });
    } else if (newPoints === 20) {
      toast({
        title: "Level up! 🚀",
        description: "You've reached level 3! Outrageous excuses unlocked.",
      });
    }
  };

  const generateExcuse = async () => {
    if (!problem.trim()) {
      toast({
        title: "Hold up!",
        description: "You need to tell me what situation you're trying to escape first.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setError(""); // Clear any previous errors
    
    try {
      // Send to webhook and wait for response
      const response = await fetch("https://erminmurat.app.n8n.cloud/webhook/get-me-outta-this", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: problem,
          tone: tone
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        setExcuse(data.output);
        updatePoints();
        
        toast({
          title: "Excuse generated!",
          description: "Your escape route has been prepared.",
        });
      } else {
        throw new Error("Webhook response not ok");
      }
      
    } catch (error) {
      console.error("Failed to send to webhook:", error);
      setError("Something went wrong while generating your excuse. Please try again.");
      setExcuse("");
      
      toast({
        title: "Oops! Something went wrong",
        description: "Failed to generate your excuse. Please try again.",
        variant: "destructive",
      });
    }
    
    setIsGenerating(false);
  };

  const fillExample = (example: string) => {
    setProblem(`I need to get out of ${example.toLowerCase()}`);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="shadow-warm mt-8">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-foreground">
            <div className="flex items-center gap-2">
              <Sparkles className="text-primary" />
              What's the situation?
            </div>
            <div className="flex flex-col items-end text-sm">
              <div className="flex items-center gap-2">
                <Trophy className="text-primary w-4 h-4" />
                Level {level} • {points} points
              </div>
              {level < 3 && (
                <p className="text-xs text-muted-foreground">
                  {getPointsToNextLevel(points)} more for {getNextLevelUnlock(level)}
                </p>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Describe the situation you need to escape from..."
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="min-h-24 resize-none"
          />
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Excuse Tone</label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue placeholder="Choose your tone" />
              </SelectTrigger>
              <SelectContent>
                {getAvailableTones(level).map((toneOption) => (
                  <SelectItem key={toneOption.value} value={toneOption.value}>
                    {toneOption.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Need inspiration? Try these:</p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_PROBLEMS.map((example, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-secondary/80 transition-smooth"
                  onClick={() => fillExample(example)}
                >
                  {example}
                </Badge>
              ))}
            </div>
          </div>
          
          <Button 
            onClick={generateExcuse} 
            disabled={isGenerating}
            variant="hero"
            size="lg"
            className="w-full"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="animate-spin" />
                Crafting your escape...
              </>
            ) : (
              <>
                <Sparkles />
                Get Me Outta This!
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {excuse && (
        <Card className="shadow-glow border-primary/20 bg-gradient-subtle">
          <CardHeader>
            <CardTitle className="text-primary">Your Perfect Excuse</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed text-foreground">{excuse}</p>
            <Button
              onClick={generateExcuse}
              variant="escape"
              className="mt-4"
              disabled={isGenerating}
            >
              <RefreshCw className={isGenerating ? "animate-spin" : ""} />
              Generate Another
            </Button>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card className="shadow-warm border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Oops! Something went wrong
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground mb-4">{error}</p>
            <Button
              onClick={generateExcuse}
              variant="outline"
              disabled={isGenerating}
            >
              <RefreshCw className={isGenerating ? "animate-spin" : ""} />
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      <Card className="shadow-warm border-muted/20">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Sparkles className="text-primary w-5 h-5" />
            Coming Soon
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/20">
              <Trophy className="text-primary w-5 h-5 mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground">Excuse History for Logged Users</h4>
                <p className="text-sm text-muted-foreground">Track your past excuses and see your most used escape routes</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/20">
              <Phone className="text-primary w-5 h-5 mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground">Emergency Call Feature</h4>
                <p className="text-sm text-muted-foreground">Trigger an automated phone call to help you escape any situation instantly</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}