
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { SizingAssistant } from "@/components/shop/SizingAssistant";
import { AIAssistant } from "@/components/shared/AIAssistant";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Heart, Share2, ShieldCheck, Truck } from "lucide-react";

export default function ProductPage({ params }: { params: { id: string } }) {
  // Static mock data for demo
  const product = {
    id: params.id,
    name: "Oversized Cashmere Overcoat",
    price: "$895.00",
    description: "A masterclass in silhouette and texture. This double-breasted overcoat is crafted from premium Mongolian cashmere blend, featuring a relaxed architectural cut and hand-stitched detailing. Designed to transition effortlessly across seasons while providing unmatched comfort.",
    details: [
      "90% Wool, 10% Cashmere",
      "Sustainably sourced fibers",
      "Relaxed fit silhouette",
      "Internal pocket with silk lining",
      "Model is 6'1\" and wearing size M"
    ],
    images: [
      PlaceHolderImages.find(i => i.id === "prod-1")?.imageUrl || "",
      PlaceHolderImages.find(i => i.id === "prod-2")?.imageUrl || "",
      PlaceHolderImages.find(i => i.id === "prod-3")?.imageUrl || "",
    ]
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-32 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Gallery */}
          <ProductGallery images={product.images} />

          {/* Right: Info */}
          <div className="space-y-12">
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">AXIS / OUTERWEAR</p>
              <h1 className="text-4xl md:text-5xl font-headline tracking-tight">{product.name}</h1>
              <p className="text-2xl font-light tracking-[0.1em]">{product.price}</p>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground font-light max-w-lg">
              {product.description}
            </p>

            {/* Sizing Section with AI Integration */}
            <div className="space-y-6 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Select Size</span>
                <SizingAssistant productId={product.id} />
              </div>
              <div className="flex flex-wrap gap-3">
                {["XS", "S", "M", "L", "XL"].map(size => (
                  <button key={size} className="w-16 h-12 border border-border flex items-center justify-center text-xs tracking-widest hover:bg-primary hover:text-primary-foreground transition-all">
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col space-y-4">
              <Button className="h-14 rounded-none bg-primary text-primary-foreground text-[10px] tracking-[0.4em] uppercase font-bold hover:opacity-90">
                ADD TO SHOPPING BAG
              </Button>
              <div className="flex gap-4">
                <Button variant="outline" className="flex-1 h-14 rounded-none text-[10px] tracking-[0.3em] uppercase">
                  <Heart className="w-4 h-4 mr-2" /> WISHLIST
                </Button>
                <Button variant="outline" className="w-14 h-14 rounded-none p-0">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t">
              <details className="group">
                <summary className="list-none flex justify-between items-center cursor-pointer py-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Details & Composition</span>
                  <span className="group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <ul className="text-xs space-y-2 pb-4 text-muted-foreground font-light list-disc pl-4">
                  {product.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </details>
              <details className="group border-t">
                <summary className="list-none flex justify-between items-center cursor-pointer py-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Shipping & Returns</span>
                  <span className="group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <div className="text-xs space-y-4 pb-4 text-muted-foreground font-light">
                  <div className="flex items-center gap-3">
                    <Truck className="w-4 h-4" /> <span>Complimentary standard shipping on all orders over $300.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4" /> <span>30-day returns on unworn items in original packaging.</span>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <AIAssistant />
    </main>
  );
}
