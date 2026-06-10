
"use client";

import React, { useState } from "react";
import { Sparkles, Loader2, Info } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { aiSizingRecommendations, type AISizingRecommendationsOutput } from "@/ai/flows/ai-sizing-recommendations-flow";
import { Button } from "@/components/ui/button";

export const SizingAssistant = ({ productId }: { productId: string }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AISizingRecommendationsOutput | null>(null);

  const findSize = async () => {
    setLoading(true);
    try {
      const res = await aiSizingRecommendations({
        userId: "user-123", // Simulated
        productId: productId,
        userMeasurements: {
          chest: 38,
          height: 70,
        }
      });
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button 
          onClick={() => !result && findSize()}
          className="text-[9px] uppercase tracking-widest flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
        >
          <Sparkles className="w-3 h-3" /> Find My Size
        </button>
      </DialogTrigger>
      <DialogContent className="rounded-none sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline italic text-2xl">AXIS Sizing Expert</DialogTitle>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">AI-Powered Recommendation</p>
        </DialogHeader>
        
        <div className="py-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
              <p className="text-[10px] uppercase tracking-[0.2em] animate-pulse">Calculating Fit Profile...</p>
            </div>
          ) : result ? (
            <div className="space-y-6">
              <div className="bg-accent p-8 text-center space-y-2">
                <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Your Recommended Size</p>
                <p className="text-6xl font-headline font-bold">{result.recommendedSize}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold">
                  <Info className="w-3 h-3" /> Stylist Reasoning
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground font-light">
                  {result.reasoning}
                </p>
              </div>
              <Button 
                onClick={() => {}} 
                className="w-full h-12 rounded-none text-[10px] tracking-[0.2em] uppercase"
              >
                SELECT SIZE {result.recommendedSize}
              </Button>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground">Error generating sizing. Please try again.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
