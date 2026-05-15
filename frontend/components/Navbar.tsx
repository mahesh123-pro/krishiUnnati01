"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ShoppingCart, User, Menu, X, Leaf, Heart, ChevronDown, PhoneCall, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { name: "Organic Rice", href: "/shop/rice", icon: "🌾" },
  { name: "Stone-ground Spices", href: "/shop/spices", icon: "🌶️" },
  { name: "Heritage Millets", href: "/shop/millets", icon: "🌿" },
  { name: "Wooden Ghani Oils", href: "/shop/oils", icon: "🏺" },
  { name: "Natural Groceries", href: "/shop/groceries", icon: "🍯" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when search or menu is open
  useEffect(() => {
    if (isSearchOpen || isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isSearchOpen, isMenuOpen]);

  return (
    <>
      {/* Cinematic Search Overlay */}
      <div className={cn(
        "fixed inset-0 z-[70] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        isSearchOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
      )}>
        <div className="absolute inset-0 bg-primary/95 backdrop-blur-3xl" />
        <div className="relative h-full flex flex-col items-center justify-center p-6 lg:p-20">
          <button 
            onClick={() => setIsSearchOpen(false)}
            className="absolute top-8 right-8 lg:top-12 lg:right-12 text-white/30 hover:text-accent hover:rotate-90 transition-all duration-500 p-2"
          >
            <X size={32} strokeWidth={1.5} />
          </button>
          
          <div className="w-full max-w-5xl animate-fade-in">
            <div className="relative group border-b border-white/20 pb-4 mb-10 transition-colors hover:border-white/40 focus-within:border-accent">
              <Search size={32} className="absolute left-0 top-1/2 -translate-y-1/2 text-white/50 group-focus-within:text-accent transition-colors duration-300" />
              <input 
                type="text" 
                autoFocus={isSearchOpen}
                placeholder="Search our harvest..." 
                className="w-full bg-transparent border-none pl-14 text-3xl md:text-5xl lg:text-7xl font-heading text-white placeholder:text-white/20 focus:ring-0 tracking-tight transition-all duration-300 outline-none"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-white/60">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Trending Now</h4>
                <div className="flex flex-col gap-4 font-body font-bold text-xs uppercase tracking-widest">
                  <Link href="/shop/rice" className="hover:text-white transition-colors flex items-center gap-2 group/link">
                    <span className="w-0 group-hover/link:w-4 h-px bg-accent transition-all duration-300" />
                    Black Heritage Rice
                  </Link>
                  <Link href="/shop/oils" className="hover:text-white transition-colors flex items-center gap-2 group/link">
                    <span className="w-0 group-hover/link:w-4 h-px bg-accent transition-all duration-300" />
                    Cold Pressed Mustard Oil
                  </Link>
                  <Link href="/shop/spices" className="hover:text-white transition-colors flex items-center gap-2 group/link">
                    <span className="w-0 group-hover/link:w-4 h-px bg-accent transition-all duration-300" />
                    Lakadong Turmeric
                  </Link>
                </div>
              </div>
              
              <div className="hidden md:block">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Latest Harvest</h4>
                <div className="flex flex-col gap-4 font-body font-bold text-xs uppercase tracking-widest text-white/40">
                  <span>Wild Forest Honey</span>
                  <span>A2 Bilona Ghee</span>
                  <span>Makar Dhwaj Tea</span>
                </div>
              </div>

              <div className="hidden lg:block bg-white/5 rounded-3xl p-8 border border-white/10 backdrop-blur-md">
                <Leaf className="text-accent mb-4" size={24} />
                <p className="text-sm italic font-heading text-white/80 leading-relaxed">
                  "Each product tells a story of the soil, the season, and the farmer's devotion."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className={cn(
        "sticky top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isScrolled 
          ? "bg-white/75 backdrop-blur-xl py-3 shadow-sm border-b border-black/5" 
          : "bg-transparent py-6"
      )}>
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* Desktop Navigation Left */}
            <div className="hidden lg:flex items-center gap-10 font-body font-bold text-[11px] uppercase tracking-[0.25em] text-primary/80">
              <div 
                className="relative group/parent"
                onMouseEnter={() => setIsCategoriesOpen(true)}
                onMouseLeave={() => setIsCategoriesOpen(false)}
              >
                <button className="flex items-center gap-1.5 hover:text-accent transition-all duration-300 py-3">
                  <span className="relative overflow-hidden pb-1">
                    Collections
                    <span className="absolute bottom-0 left-0 w-full h-px bg-accent -translate-x-[105%] group-hover/parent:translate-x-0 transition-transform duration-300 ease-out" />
                  </span>
                  <ChevronDown size={14} className={cn("transition-transform duration-300", isCategoriesOpen && "rotate-180 text-accent")} />
                </button>
                
                {/* Categories Dropdown */}
                <div className={cn(
                  "absolute top-full left-0 pt-4 transition-all duration-300 ease-in-out",
                  isCategoriesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
                )}>
                  <div className="bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-primary/5 p-4 w-[280px] overflow-hidden">
                    <div className="flex flex-col gap-1">
                      {categories.map((cat, i) => (
                        <Link 
                          key={cat.name} 
                          href={cat.href}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-cream transition-all group/item"
                          style={{ transitionDelay: isCategoriesOpen ? `${i * 30}ms` : '0ms' }}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl transform group-hover/item:scale-110 transition-transform duration-300 drop-shadow-sm">{cat.icon}</span>
                            <span className="text-primary font-body font-bold text-[10px] uppercase tracking-[0.1em] group-hover/item:text-accent transition-colors">
                              {cat.name}
                            </span>
                          </div>
                          <ArrowRight size={14} className="text-accent opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-300 ease-out" />
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-primary/5">
                      <Link href="/shop" className="group flex items-center justify-center gap-2 py-2.5 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-[0.2em] rounded-lg hover:bg-primary hover:text-white transition-all duration-300">
                        View Full Harvest
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              
              <Link href="/our-farm" className="hover:text-accent transition-all duration-300 group relative py-3">
                <span className="relative overflow-hidden pb-1">
                  Story
                  <span className="absolute bottom-0 left-0 w-full h-px bg-accent -translate-x-[105%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                </span>
              </Link>
              <Link href="/bulk-orders" className="hover:text-accent transition-all duration-300 group relative py-3">
                <span className="relative overflow-hidden pb-1">
                  Bespoke
                  <span className="absolute bottom-0 left-0 w-full h-px bg-accent -translate-x-[105%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                </span>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden text-primary p-3 bg-white/50 border border-primary/10 hover:bg-beige/80 rounded-full transition-colors backdrop-blur-sm shadow-sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
            </button>

            {/* Logo Section - Centered */}
            <Link href="/" className="flex flex-col items-center group lg:absolute lg:left-1/2 lg:-translate-x-1/2">
              <Image 
                src="/images/krishiunnati.png" 
                alt="Krishi Unnati Logo" 
                width={240} 
                height={80} 
                className="h-16 lg:h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            {/* Icons Right */}
            <div className="flex items-center gap-1.5 lg:gap-4 text-primary/80">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-3 hover:text-accent transition-all duration-500"
                aria-label="Search"
              >
                <Search size={20} strokeWidth={1.5} />
              </button>
              
              <Link href="/account" className="p-3 hover:text-accent transition-all duration-500 hidden sm:flex" aria-label="Account">
                <User size={20} strokeWidth={1.5} />
              </Link>
              
              <Link href="/cart" className="relative ml-1 sm:ml-3 flex items-center group">
                <div className="flex items-center gap-2 pl-5 pr-1.5 py-1.5 bg-white/50 backdrop-blur-lg rounded-full border border-primary/20 hover:border-accent hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md">
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary/70 group-hover:text-primary transition-colors hidden sm:block">Cart</span>
                  <div className="relative bg-primary group-hover:bg-accent w-9 h-9 flex items-center justify-center rounded-full shadow-inner transition-colors duration-300">
                    <ShoppingCart size={16} className="text-white transform group-hover:-translate-y-0.5 transition-transform duration-300" />
                    <span className="absolute -top-1.5 -right-1.5 bg-white text-primary font-bold text-[10px] w-5 h-5 flex items-center justify-center rounded-full border border-primary/10 shadow-sm transition-transform duration-300 group-hover:scale-110">
                      0
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu - Full Screen Reveal */}
        <div className={cn(
          "lg:hidden fixed inset-0 top-0 bg-white z-[80] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}>
          <div className="h-full flex flex-col p-8 pt-24 bg-cream">
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 text-primary/40 hover:text-primary p-2"
            >
              <X size={32} strokeWidth={1} />
            </button>

            <div className="flex flex-col gap-8 text-4xl font-heading text-primary">
              {['Home', 'Shop All', 'Our Farm Story', 'Bespoke Gifting', 'Contact Us'].map((item, idx) => (
                <Link 
                  key={item} 
                  href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/ /g, '-')}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between group"
                  style={{ transitionDelay: `${idx * 50}ms` }}
                >
                  <span className="group-hover:text-accent group-hover:translate-x-2 transition-all duration-500">{item}</span>
                  <ArrowRight size={20} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
            
            <div className="mt-auto space-y-12 pb-8">
              <div className="grid grid-cols-2 gap-4">
                {categories.slice(0, 4).map((cat) => (
                  <Link 
                    key={cat.name} 
                    href={cat.href}
                    className="p-4 rounded-2xl bg-white border border-primary/5 flex flex-col gap-2"
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-primary/60">{cat.name}</span>
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-5 p-6 bg-primary rounded-3xl text-white">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md">
                  <PhoneCall size={20} className="text-accent" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Personal Assistance</p>
                  <p className="text-lg font-heading tracking-wide">+91 40 2355 9999</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
