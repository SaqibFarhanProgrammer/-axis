
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export const ProductGallery = ({ images }: { images: string[] }) => {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-4 order-2 md:order-1">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelected(idx)}
            className={cn(
              "relative w-20 aspect-[3/4] overflow-hidden bg-accent transition-all",
              selected === idx ? "ring-1 ring-primary ring-offset-2 opacity-100" : "opacity-50 hover:opacity-100"
            )}
          >
            <Image src={img} alt={`Thumb ${idx}`} fill className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 order-1 md:order-2 relative aspect-[3/4] bg-accent overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            <Image
              src={images[selected]}
              alt="Main Product"
              fill
              className="object-cover axis-hover-zoom cursor-zoom-in"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
