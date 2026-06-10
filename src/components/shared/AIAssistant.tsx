
"use client";

import React, { useState } from "react";
import { Sparkles, X, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalizedOutfitSuggestions, type PersonalizedOutfitSuggestionsOutput } from "@/ai/flows/personalized-outfit-suggestions-flow";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<PersonalizedOutfitSuggestionsOutput | null>(null);

  const getSuggestions = async () => {
    setLoading(true);
    try {
      const res = await personalizedOutfitSuggestions({
        browsingHistory: ["minimalist coat", "silk trousers", "leather boots"],
        currentCollectionTrends: ["architectural silhouettes", "neutral palettes", "sustainable textures"],
        preferences: ["minimalist", "professional"],
      });
      setSuggestions(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={() => {
          setIsOpen(true);
          if (!suggestions) getSuggestions();
        }}
        className="fixed bottom-8 right-8 rounded-full w-14 h-14 bg-primary text-primary-foreground shadow-2xl z-40 hover:scale-110 transition-transform"
      >
        <Sparkles className="w-6 h-6" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-background border-l z-50 shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b flex items-center justify-between">
              <div>
                <h3 className="font-headline text-2xl">AXIS Assistant</h3>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">Personal Stylist AI</p>
              </div>
              <button onClick={() => setIsOpen(false)}>
                <X className="w-6 h-6 stroke-1" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center space-y-4">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                  <p className="text-[10px] uppercase tracking-[0.2em] animate-pulse">Analyzing Trends...</p>
                </div>
              ) : (
                suggestions?.suggestions.map((suggestion, idx) => (
                  <div key={idx} className="space-y-4 border-b pb-8 last:border-0">
                    <h4 className="font-headline text-xl italic">{suggestion.outfitName}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{suggestion.description}</p>
                    <div className="space-y-2">
                      <p className="text-[10px] uppercase tracking-widest font-bold">Recommended Items</p>
                      <ul className="space-y-1">
                        {suggestion.items.map((item, i) => (
                          <li key={i} className="text-xs flex items-center">
                            <ArrowRight className="w-3 h-3 mr-2 opacity-50" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {suggestion.styleKeywords.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-accent text-[9px] uppercase tracking-widest">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 bg-accent/50 border-t">
              <Button variant="default" className="w-full rounded-none h-12 text-[10px] tracking-[0.2em] uppercase">
                Shop My Suggestions
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
