"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Download, Loader2, Play, SlidersHorizontal, Volume2, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type TtsToolProps = {
  isDemo?: boolean;
};

export function TtsTool({ isDemo = false }: TtsToolProps) {
  const { toast } = useToast();
  const [text, setText] = useState("Hello, world! Welcome to ClearVoiceAI, the best free text to speech tool.");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>('');
  const [speed, setSpeed] = useState([1]);
  const [pitch, setPitch] = useState([1]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      if (availableVoices.length > 0) {
        setVoices(availableVoices);
        // Prefer a Google US English voice if available
        const googleVoice = availableVoices.find(v => v.name === 'Google US English');
        setSelectedVoice(googleVoice ? googleVoice.voiceURI : availableVoices[0].voiceURI);
      }
    };

    // Voices are loaded asynchronously
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices(); // Initial call

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePlay = () => {
    if (!isClient || !text || isSpeaking) return;

    window.speechSynthesis.cancel(); // Cancel any previous speech

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find(v => v.voiceURI === selectedVoice);
    if (voice) {
      utterance.voice = voice;
    }
    utterance.pitch = pitch[0];
    utterance.rate = speed[0];

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      toast({
        title: "Speech Error",
        description: "An error occurred while trying to play the audio.",
        variant: "destructive",
      });
    };

    window.speechSynthesis.speak(utterance);
  };
  
  const handleConvert = () => {
    if (!text) {
        toast({ title: "Input is empty", description: "Please enter some text to convert."});
        return;
    }
    setIsLoading(true);
    // Simulate API call for conversion
    setTimeout(() => {
        setIsLoading(false);
        toast({
            title: "Conversion Complete",
            description: "Your audio is ready to be played.",
        });
        handlePlay();
    }, 1500);
  }

  const handleDownload = () => {
    toast({
        title: "Feature in Development",
        description: "MP3 download is coming soon! This is a demo feature.",
    });
  }

  return (
    <div className="glowing-border">
      <Card className={cn("w-full glass-card border-none", isDemo ? "max-w-4xl mx-auto" : "max-w-7xl mx-auto")}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-2xl">
              <Zap className="text-primary"/>
              <span>{isDemo ? "Try the Demo" : "TTS Studio"}</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <Textarea
                placeholder="Enter your text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[200px] text-lg bg-background/50"
              />
              <div className="text-sm text-muted-foreground">
                Characters: {text.length} / 2000
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="voice-select" className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4" />
                    Voice
                </Label>
                <Select value={selectedVoice} onValueChange={setSelectedVoice} disabled={!isClient || voices.length === 0}>
                  <SelectTrigger id="voice-select">
                    <SelectValue placeholder="Select a voice..." />
                  </SelectTrigger>
                  <SelectContent>
                    {voices.map((voice) => (
                      <SelectItem key={voice.voiceURI} value={voice.voiceURI}>
                        {voice.name} ({voice.lang})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                 <Label htmlFor="speed-slider" className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    Voice Settings
                </Label>
                <div className="space-y-4 pt-2">
                    <div className="grid gap-2">
                        <Label>Speed: {speed[0].toFixed(1)}x</Label>
                        <Slider id="speed-slider" min={0.5} max={2} step={0.1} value={speed} onValueChange={setSpeed} />
                    </div>
                    <div className="grid gap-2">
                        <Label>Pitch: {pitch[0].toFixed(1)}</Label>
                        <Slider id="pitch-slider" min={0} max={2} step={0.1} value={pitch} onValueChange={setPitch} />
                    </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={handleConvert} disabled={isLoading || isSpeaking} className="flex-1">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Converting...
                </>
              ) : isSpeaking ? (
                <>
                    <Play className="mr-2 h-5 w-5" />
                    Speaking...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-5 w-5" />
                  Convert to Speech
                </>
              )}
            </Button>
            <Button size="lg" variant="outline" onClick={handleDownload} disabled={isLoading}>
                <Download className="mr-2 h-5 w-5" />
                Download MP3
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
