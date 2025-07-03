import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, RefreshCw, Trophy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const EXCUSES = [
  "My cat has developed separation anxiety and I can't leave them alone right now.",
  "I'm having an allergic reaction to something and need to figure out what it is.",
  "My neighbor's water pipe burst and flooded my place - I need to deal with the cleanup.",
  "I got food poisoning from that new restaurant everyone's been raving about.",
  "My car broke down in the middle of nowhere and I'm waiting for a tow truck.",
  "I accidentally locked myself out and the locksmith won't be here for hours.",
  "My elderly relative needs urgent help with their computer/phone and I'm the only one who can assist.",
  "I have a migraine so severe that I can't even look at screens properly.",
  "My basement is flooding and I need to move everything before it gets ruined.",
  "I'm having a severe panic attack and need to stay somewhere familiar and safe.",
  "My dog ate something toxic and I need to rush them to the emergency vet.",
  "The power went out and spoiled all my food - I need to go grocery shopping immediately.",
  "I'm dealing with a family emergency that just came up unexpectedly.",
  "I have severe stomach flu and I'm basically living in the bathroom right now.",
  "My apartment's smoke detector has been beeping for hours and I can't figure out how to fix it.",
  "I'm having a bad reaction to new medication and need to contact my doctor.",
  "My upstairs neighbor's toilet is leaking through my ceiling.",
  "I twisted my ankle really badly and can barely walk.",
  "I'm having dental pain so severe I can't concentrate on anything else.",
  "My phone and laptop both died and I need to get them fixed to handle important communications."
];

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
    { value: "funny", label: "Funny" }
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
    
    try {
      // Send to webhook and wait for response
      const response = await fetch("https://erminmurat.app.n8n.cloud/webhook-test/get-me-outta-this", {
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
        const data = await response.text();
        setExcuse(data);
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
      // Fallback to random excuse if webhook fails
      const randomExcuse = EXCUSES[Math.floor(Math.random() * EXCUSES.length)];
      setExcuse(randomExcuse);
      
      toast({
        title: "Excuse generated!",
        description: "Your escape route has been prepared (using backup system).",
      });
    }
    
    setIsGenerating(false);
  };

  const fillExample = (example: string) => {
    setProblem(`I need to get out of ${example.toLowerCase()}`);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="shadow-warm">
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
    </div>
  );
}