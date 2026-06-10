
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AIAssistant } from "@/components/shared/AIAssistant";
import { ProductCard } from "@/components/shop/ProductCard";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { SlidersHorizontal, Search } from "lucide-react";

export default function ShopPage() {
  const products = [
    { id: "1", name: "Structured Wool Blazer", price: "$495", category: "Outerwear", img: PlaceHolderImages.find(i => i.id === "prod-1")?.imageUrl || "" },
    { id: "2", name: "Silk Satin Gown", price: "$650", category: "Dresses", img: PlaceHolderImages.find(i => i.id === "prod-2")?.imageUrl || "" },
    { id: "3", name: "Tailored Tapered Pants", price: "$225", category: "Trousers", img: PlaceHolderImages.find(i => i.id === "prod-3")?.imageUrl || "" },
    { id: "4", name: "Nappa Leather Chelsea", price: "$395", category: "Footwear", img: PlaceHolderImages.find(i => i.id === "prod-4")?.imageUrl || "" },
    { id: "5", name: "Linen Relaxed Shirt", price: "$185", category: "Shirts", img: PlaceHolderImages.find(i => i.id === "cat-men")?.imageUrl || "" },
    { id: "6", name: "Minimalist Trench", price: "$550", category: "Outerwear", img: PlaceHolderImages.find(i => i.id === "cat-women")?.imageUrl || "" },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-40 pb-24">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 space-y-8 md:space-y-0">
          <div>
            <h1 className="text-5xl md:text-6xl font-headline italic mb-4">All Collections</h1>
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Refined silhouettes for the modern architect.</p>
          </div>
          <div className="flex items-center space-x-8 w-full md:w-auto border-b border-primary pb-2">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer hover:opacity-60">
              <SlidersHorizontal className="w-4 h-4 stroke-1" /> Filters
            </div>
            <div className="flex-1 md:w-64 flex items-center gap-2">
              <Search className="w-4 h-4 stroke-1 opacity-50" />
              <input 
                type="text" 
                placeholder="SEARCH..." 
                className="bg-transparent border-none text-[10px] tracking-[0.2em] uppercase focus:outline-none placeholder:text-muted-foreground/40 w-full"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-20">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} image={product.img} />
          ))}
          {/* Duplicate for visual density */}
          {products.map((product) => (
            <ProductCard key={product.id + '-copy'} {...product} image={product.img} />
          ))}
        </div>

        {/* Pagination placeholder */}
        <div className="mt-24 flex items-center justify-center space-x-12">
          <button className="text-[10px] uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-opacity disabled:opacity-20" disabled>Previous</button>
          <div className="flex items-center space-x-6 text-[10px] font-bold">
            <span className="border-b border-primary pb-1">01</span>
            <span className="opacity-40 hover:opacity-100 cursor-pointer">02</span>
            <span className="opacity-40 hover:opacity-100 cursor-pointer">03</span>
          </div>
          <button className="text-[10px] uppercase tracking-[0.3em] hover:opacity-60 transition-opacity">Next</button>
        </div>
      </div>

      <Footer />
      <AIAssistant />
    </main>
  );
}
