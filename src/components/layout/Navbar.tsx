
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, User, Heart, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-background/80 backdrop-blur-md border-b py-4" : "bg-transparent py-8"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Left: Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          <Link href="/shop" className="text-xs uppercase tracking-[0.2em] font-medium hover:text-accent-foreground transition-colors">Shop</Link>
          <Link href="/shop?cat=men" className="text-xs uppercase tracking-[0.2em] font-medium hover:text-accent-foreground transition-colors">Men</Link>
          <Link href="/shop?cat=women" className="text-xs uppercase tracking-[0.2em] font-medium hover:text-accent-foreground transition-colors">Women</Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden" onClick={() => setIsMenuOpen(true)}>
          <Menu className="w-5 h-5" />
        </button>

        {/* Center: Branding */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="text-3xl font-headline tracking-[0.2em] font-bold">AXIS</span>
        </Link>

        {/* Right: Icons */}
        <div className="flex items-center space-x-6">
          <button className="hover:opacity-60 transition-opacity">
            <Search className="w-5 h-5 stroke-1" />
          </button>
          <Link href="/wishlist" className="hidden sm:block hover:opacity-60 transition-opacity">
            <Heart className="w-5 h-5 stroke-1" />
          </Link>
          <Link href="/login" className="hover:opacity-60 transition-opacity">
            <User className="w-5 h-5 stroke-1" />
          </Link>
          <Link href="/cart" className="relative hover:opacity-60 transition-opacity">
            <ShoppingBag className="w-5 h-5 stroke-1" />
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[8px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold">0</span>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={cn(
        "fixed inset-0 bg-background z-[60] transform transition-transform duration-500 flex flex-col p-10",
        isMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <button className="self-end" onClick={() => setIsMenuOpen(false)}>
          <X className="w-8 h-8 stroke-1" />
        </button>
        <div className="flex flex-col space-y-8 mt-12">
          <Link href="/shop" onClick={() => setIsMenuOpen(false)} className="text-2xl font-headline italic tracking-wide">Collections</Link>
          <Link href="/shop?cat=men" onClick={() => setIsMenuOpen(false)} className="text-2xl font-headline italic tracking-wide">Men</Link>
          <Link href="/shop?cat=women" onClick={() => setIsMenuOpen(false)} className="text-2xl font-headline italic tracking-wide">Women</Link>
          <Link href="/shop?cat=kids" onClick={() => setIsMenuOpen(false)} className="text-2xl font-headline italic tracking-wide">Kids</Link>
          <hr className="border-border/50" />
          <Link href="/dashboard" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-widest">Profile</Link>
          <Link href="/wishlist" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-widest">Wishlist</Link>
        </div>
      </div>
    </nav>
  );
};
