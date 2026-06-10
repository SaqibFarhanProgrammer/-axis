
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AIAssistant } from "@/components/shared/AIAssistant";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const cartItems = [
    { id: "1", name: "Structured Wool Blazer", price: 495, size: "M", quantity: 1, img: PlaceHolderImages.find(i => i.id === "prod-1")?.imageUrl || "" },
    { id: "2", name: "Silk Satin Gown", price: 650, size: "S", quantity: 1, img: PlaceHolderImages.find(i => i.id === "prod-2")?.imageUrl || "" },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-40 pb-24">
        <h1 className="text-5xl font-headline italic mb-16">Shopping Bag</h1>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Left: Items */}
            <div className="lg:col-span-2 space-y-8">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-8 pb-8 border-b last:border-0 items-start">
                  <div className="relative w-32 aspect-[3/4] bg-accent overflow-hidden">
                    <Image src={item.img} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between h-full space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h3 className="font-headline text-xl tracking-wide">{item.name}</h3>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Size: {item.size}</p>
                      </div>
                      <p className="font-medium tracking-widest">${item.price}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center border border-border">
                        <button className="px-3 py-1 hover:bg-accent transition-colors">-</button>
                        <span className="px-4 text-xs font-bold">{item.quantity}</span>
                        <button className="px-3 py-1 hover:bg-accent transition-colors">+</button>
                      </div>
                      <button className="text-muted-foreground hover:text-destructive transition-colors">
                        <Trash2 className="w-4 h-4 stroke-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Summary */}
            <div className="lg:col-span-1">
              <div className="bg-accent/30 p-8 space-y-8">
                <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold border-b pb-4">Order Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between text-xs tracking-widest text-muted-foreground">
                    <span>SUBTOTAL</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs tracking-widest text-muted-foreground">
                    <span>SHIPPING</span>
                    <span className="text-[9px] uppercase">Calculated at next step</span>
                  </div>
                  <div className="pt-4 border-t flex justify-between font-bold text-sm tracking-widest">
                    <span>ESTIMATED TOTAL</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                </div>
                <Link href="/checkout" className="block">
                  <Button className="w-full h-14 rounded-none bg-primary text-primary-foreground text-[10px] tracking-[0.3em] uppercase font-bold">
                    PROCEED TO CHECKOUT
                  </Button>
                </Link>
                <p className="text-[9px] text-center text-muted-foreground tracking-widest uppercase">
                  Secure checkout powered by Stripe
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-24 space-y-8">
            <p className="text-sm tracking-widest uppercase text-muted-foreground">Your bag is currently empty.</p>
            <Link href="/shop">
              <Button variant="outline" className="h-14 px-12 rounded-none text-[10px] tracking-[0.3em] uppercase">
                RETURN TO SHOP
              </Button>
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
