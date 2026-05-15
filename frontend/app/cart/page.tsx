"use client";

import React, { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import { ShoppingBag, ArrowRight, Trash2, Minus, Plus, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function CartPage() {
  const [items, setItems] = useState([
    {
      id: "1",
      name: "Organic Black Rice (Kala Namak)",
      price: 245,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800",
      weight: "1kg"
    },
    {
      id: "2",
      name: "Hand-pounded Turmeric Powder",
      price: 180,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
      weight: "250g"
    }
  ]);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 50;
  const total = subtotal + shipping;

  const updateQuantity = (id: string, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <main className="flex flex-col min-h-screen bg-beige/10">

      {/* Unified Checkout Header */}
      <header className="bg-white border-b border-primary/5 pt-8 pb-12 lg:pt-12 lg:pb-16 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] -mr-32 -mt-32 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            
            {/* Logo & Navigation Back */}
            <div className="flex flex-col gap-6">
              <Link href="/" className="flex flex-col group w-fit">
                <Image 
                  src="/images/krishiunnati.png" 
                  alt="Krishi Unnati Logo" 
                  width={240} 
                  height={80} 
                  className="h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              
              <Link href="/shop" className="group flex items-center gap-3 text-primary/40 font-body font-bold text-[10px] uppercase tracking-[0.2em] hover:text-accent transition-colors w-fit">
                <div className="w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-accent/10 group-hover:border-accent/20 transition-all">
                  <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> 
                </div>
                Back to the Harvest
              </Link>
            </div>

            {/* Cart Status & Progress */}
            <div className="flex flex-col lg:items-end gap-6">
              <div className="flex items-center gap-4 lg:gap-8">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-heading font-medium text-lg shadow-[0_4px_20px_rgba(0,0,0,0.15)] relative">
                    01
                    <div className="absolute -inset-1 border border-primary/20 rounded-full" />
                  </div>
                  <span className="text-[10px] font-body font-bold text-primary uppercase tracking-[0.2em]">Selection</span>
                </div>
                <div className="w-12 lg:w-16 h-px bg-primary/10 mb-6" />
                <div className="flex flex-col items-center gap-3 opacity-40">
                  <div className="w-10 h-10 rounded-full border border-primary text-primary flex items-center justify-center font-heading font-medium text-lg">02</div>
                  <span className="text-[10px] font-body font-bold text-primary uppercase tracking-[0.2em]">Address</span>
                </div>
                <div className="w-12 lg:w-16 h-px bg-primary/10 mb-6" />
                <div className="flex flex-col items-center gap-3 opacity-40">
                  <div className="w-10 h-10 rounded-full border border-primary text-primary flex items-center justify-center font-heading font-medium text-lg">03</div>
                  <span className="text-[10px] font-body font-bold text-primary uppercase tracking-[0.2em]">Secure</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 lg:mt-24">
            <h1 className="text-5xl lg:text-7xl font-heading text-primary mb-4 leading-tight">Your <span className="text-accent italic font-light">Selection</span></h1>
            <p className="text-primary/60 font-body text-base lg:text-lg max-w-lg leading-relaxed">Review your hand-picked organic staples. Each item is nurtured with tradition and processed with purity.</p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">

        {items.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Cart Items */}
            <div className="lg:w-[65%] space-y-6">
              {items.map((item) => (
                <div key={item.id} className="group bg-white p-4 lg:p-6 rounded-[24px] shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex flex-col sm:flex-row items-center gap-6 lg:gap-8 border border-primary/5 transition-all duration-300">
                  <div className="w-full sm:w-36 h-36 rounded-2xl overflow-hidden bg-primary/5 shrink-0 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  
                  <div className="flex-grow space-y-3 text-center sm:text-left">
                    <h3 className="text-xl lg:text-2xl font-heading text-primary leading-tight">{item.name}</h3>
                    <p className="text-[10px] font-body font-bold text-primary/40 uppercase tracking-[0.2em]">{item.weight}</p>
                    <p className="text-lg font-heading text-accent">₹{item.price}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 shrink-0">
                    <div className="flex items-center bg-primary/5 p-1 rounded-full border border-primary/10">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm hover:text-accent transition-all text-primary/70"
                      >
                        <Minus size={14} strokeWidth={2.5} />
                      </button>
                      <span className="w-8 text-center font-heading font-medium text-lg text-primary">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm hover:text-accent transition-all text-primary/70"
                      >
                        <Plus size={14} strokeWidth={2.5} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(item.id)}
                      className="w-12 h-12 flex items-center justify-center rounded-full text-primary/30 hover:bg-red-50 hover:text-red-500 transition-all"
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-8">
                <Link href="/shop" className="inline-flex items-center gap-3 text-primary font-body font-bold text-[10px] uppercase tracking-[0.2em] hover:text-accent transition-colors group">
                  <div className="w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-accent/10 group-hover:border-accent/20 transition-all">
                    <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> 
                  </div>
                  Continue Harvesting
                </Link>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:w-[35%]">
              <div className="bg-primary text-white p-8 lg:p-12 rounded-[32px] shadow-[0_20px_40px_rgba(33,43,38,0.15)] sticky top-32">
                <h3 className="text-3xl font-heading mb-10">Harvest Summary</h3>
                
                <div className="space-y-6 mb-10 border-b border-white/10 pb-10">
                  <div className="flex justify-between items-center font-body text-sm">
                    <span className="opacity-60">Subtotal</span>
                    <span className="font-medium text-lg">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between items-center font-body text-sm">
                    <span className="opacity-60">Shipping</span>
                    <span className="font-medium text-lg">₹{shipping}</span>
                  </div>
                  <div className="flex justify-between items-center font-body text-sm text-accent">
                    <span className="opacity-60">Discount</span>
                    <span className="font-medium text-lg">-₹0</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-12">
                  <span className="text-lg font-body font-bold uppercase tracking-wider">Total</span>
                  <span className="text-4xl font-heading text-accent">₹{total}</span>
                </div>

                <button className="w-full py-5 lg:py-6 bg-accent text-primary font-body font-bold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-white transition-all shadow-[0_8px_20px_rgba(224,168,46,0.3)] flex items-center justify-center gap-3 group">
                  Proceed to Checkout
                  <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                </button>

                <div className="mt-8 flex items-center justify-center gap-3 text-[9px] font-body font-bold uppercase tracking-[0.2em] text-white/40">
                  <ShieldCheck size={16} className="text-white/60" />
                  Secure Encrypted Checkout
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-24 lg:py-32 text-center space-y-8 bg-white rounded-[40px] border border-primary/5 shadow-sm hover:shadow-md transition-shadow duration-500 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
            
            <div className="relative z-10">
              <div className="w-32 h-32 bg-primary/5 rounded-full flex items-center justify-center mx-auto text-primary/30 mb-8 border border-white shadow-inner">
                <ShoppingBag size={48} strokeWidth={1.5} />
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-heading text-primary">Your basket is <span className="text-accent italic">waiting</span></h2>
                <p className="text-primary/60 font-body text-base lg:text-lg max-w-md mx-auto leading-relaxed">
                  It seems you haven't added any of our farm-fresh harvests to your selection yet.
                </p>
              </div>
            </div>

            <div className="pt-6 relative z-10">
              <Link href="/shop" className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-body font-bold text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-accent transition-colors shadow-lg group">
                Discover Our Harvest
                <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>
          </div>
        )}
      </div>


    </main>
  );
}
