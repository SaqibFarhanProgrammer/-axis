
import React from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <span className="text-3xl font-headline tracking-[0.2em] font-bold block mb-6">AXIS</span>
            <p className="text-xs tracking-wider text-muted-foreground/80 leading-relaxed uppercase">
              Defining modern elegance through architectural silhouettes and sustainable luxury since 2024.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">Explore</h4>
            <ul className="space-y-4 text-xs tracking-widest text-muted-foreground/80">
              <li><Link href="/shop" className="hover:text-primary-foreground transition-colors">Collections</Link></li>
              <li><Link href="/shop?cat=new" className="hover:text-primary-foreground transition-colors">New Arrivals</Link></li>
              <li><Link href="/shop?cat=featured" className="hover:text-primary-foreground transition-colors">Featured</Link></li>
              <li><Link href="/about" className="hover:text-primary-foreground transition-colors">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">Support</h4>
            <ul className="space-y-4 text-xs tracking-widest text-muted-foreground/80">
              <li><Link href="/shipping" className="hover:text-primary-foreground transition-colors">Shipping Info</Link></li>
              <li><Link href="/returns" className="hover:text-primary-foreground transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/contact" className="hover:text-primary-foreground transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-primary-foreground transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">Journal</h4>
            <p className="text-xs text-muted-foreground/80 mb-6 tracking-wide">
              Subscribe for exclusive previews and latest trend reports.
            </p>
            <div className="flex space-x-2">
              <Input 
                className="bg-transparent border-primary-foreground/20 text-xs tracking-widest focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/40 rounded-none h-10" 
                placeholder="EMAIL ADDRESS"
              />
              <Button variant="outline" className="border-primary-foreground/20 hover:bg-primary-foreground hover:text-primary rounded-none h-10 text-[10px] tracking-[0.2em]">
                JOIN
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] tracking-[0.3em] uppercase text-muted-foreground/40">
          <p>&copy; 2024 AXIS LUXURY GROUP. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8">
            <Link href="/privacy" className="hover:text-primary-foreground">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary-foreground">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
