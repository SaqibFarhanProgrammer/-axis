
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
  className?: string;
}

export const ProductCard = ({ id, name, price, image, category, className }: ProductCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("group cursor-pointer", className)}
    >
      <Link href={`/product/${id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-accent mb-4">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover axis-hover-zoom grayscale-[0.3] group-hover:grayscale-0"
            data-ai-hint="fashion product"
          />
          <button className="absolute top-4 right-4 z-10 p-2 bg-background/80 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity">
            <Heart className="w-4 h-4 stroke-1" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-md p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold">Quick Add +</p>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">{category}</p>
          <h3 className="font-headline text-base tracking-wide">{name}</h3>
          <p className="text-xs font-medium tracking-widest">{price}</p>
        </div>
      </Link>
    </motion.div>
  );
};
