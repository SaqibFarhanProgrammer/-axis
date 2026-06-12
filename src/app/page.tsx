import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AIAssistant } from "@/components/shared/AIAssistant";
import { ProductCard } from "@/components/shop/ProductCard";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const heroImg =
    PlaceHolderImages.find((img) => img.id === "hero-main")?.imageUrl || "";

  const categories = [
    {
      id: "cat-men",
      label: "Men",
      img: PlaceHolderImages.find((i) => i.id === "cat-men")?.imageUrl || "",
    },
    {
      id: "cat-women",
      label: "Women",
      img: PlaceHolderImages.find((i) => i.id === "cat-women")?.imageUrl || "",
    },
    {
      id: "cat-kids",
      label: "Kids",
      img: PlaceHolderImages.find((i) => i.id === "cat-kids")?.imageUrl || "",
    },
  ];

  const newCollection = [
    {
      id: "1",
      name: "Structured Blazer",
      price: "$295",
      category: "New In",
      img: PlaceHolderImages.find((i) => i.id === "prod-1")?.imageUrl || "",
    },
    {
      id: "2",
      name: "Crepe Midi Skirt",
      price: "$180",
      category: "Collection 02",
      img: PlaceHolderImages.find((i) => i.id === "prod-2")?.imageUrl || "",
    },
    {
      id: "3",
      name: "Merino Knit Polo",
      price: "$145",
      category: "New In",
      img: PlaceHolderImages.find((i) => i.id === "prod-3")?.imageUrl || "",
    },
    {
      id: "4",
      name: "Leather Tote",
      price: "$420",
      category: "Accessories",
      img: PlaceHolderImages.find((i) => i.id === "prod-4")?.imageUrl || "",
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <Image
          src={heroImg}
          alt="AXIS Hero"
          fill
          priority
          className="object-cover scale-105 animate-[scale-slow_20s_ease-in-out_infinite]"
          data-ai-hint="fashion model"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center text-white space-y-6">
          <h1 className="text-7xl md:text-9xl font-headline tracking-[0.3em] font-bold uppercase animate-in fade-in slide-in-from-bottom-10 duration-1000">
            AXIS
          </h1>
          <p className="text-xs md:text-sm uppercase tracking-[0.5em] font-medium animate-in fade-in slide-in-from-bottom-10 delay-300 duration-1000">
            Evolution of Modern Wardrobe
          </p>
          <div className="pt-8 flex flex-col md:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 delay-500 duration-1000">
            <Link
              href="/shop"
              className="bg-white text-black px-12 py-4 text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-black hover:text-white transition-all"
            >
              EXPLORE COLLECTION
            </Link>
            <Link
              href="/shop?cat=new"
              className="border border-white text-white px-12 py-4 text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-white hover:text-black transition-all"
            >
              SHOP NEW IN
            </Link>
          </div>
        </div>
      </section>

      {/* Category Sections */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {categories.map((cat, idx) => (
            <Link
              href={`/shop?cat=${cat.id}`}
              key={cat.id}
              className="group relative aspect-[3/4] overflow-hidden bg-accent"
            >
              <Image
                src={cat.img}
                alt={cat.label}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                data-ai-hint={cat.label.toLowerCase() + " fashion"}
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="text-3xl font-headline italic mb-2">
                  {cat.label}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.3em] flex items-center">
                  Shop Now <ArrowRight className="ml-2 w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Collection Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Edition 01/24
              </p>
              <h2 className="text-4xl md:text-5xl font-headline italic">
                New Collection
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-[0.2em] font-bold border-b border-primary pb-1 hover:text-accent-foreground transition-colors"
            >
              View All Items
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {newCollection.map((item) => (
              <ProductCard key={item.id} {...item} image={item.img} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Ethos / Featured */}
      <section className="relative h-[80vh] bg-primary text-primary-foreground flex items-center overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block overflow-hidden">
          <Image
            src="https://picsum.photos/seed/axis-detail/1200/1600"
            alt="Craftsmanship"
            fill
            className="object-cover opacity-60"
            data-ai-hint="fashion detail"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 lg:w-1/2">
          <div className="max-w-xl space-y-8">
            <h2 className="text-5xl md:text-6xl font-headline leading-tight italic">
              Uncompromising craftsmanship in every stitch.
            </h2>
            <p className="text-lg tracking-wide text-muted-foreground leading-relaxed">
              At AXIS, we believe luxury should be felt as much as seen. Our
              design ethos revolves around longevity, using the finest materials
              sourced from historic mills across Europe.
            </p>
            <Button
              variant="outline"
              className="border-primary-foreground/20 text-[10px] tracking-[0.3em] h-14 px-12 rounded-none hover:bg-primary-foreground hover:text-primary"
            >
              LEARN ABOUT OUR PROCESS
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] mb-12">
            Voices of AXIS
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-6">
                <div className="flex justify-center space-x-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-3 h-3 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-xl font-headline italic leading-relaxed">
                  "The quality of the wool coat is exceptional. A truly timeless
                  piece that feels like architectural art."
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold">
                  — ELENA V., PARIS
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 container mx-auto px-6 text-center border-t">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-headline italic">
            Join the AXIS Journal
          </h2>
          <p className="text-sm tracking-widest text-muted-foreground uppercase">
            Receive early access to seasonal lookbooks and private sales.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4">
            <input
              type="email"
              placeholder="YOUR EMAIL"
              className="w-full md:w-96 bg-transparent border-b border-primary p-4 text-xs tracking-[0.3em] uppercase focus:outline-none focus:border-accent-foreground"
            />
            <button className="bg-primary text-primary-foreground px-12 py-4 text-[10px] tracking-[0.3em] uppercase font-bold hover:opacity-90">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <AIAssistant />
    </main>
  );
}
