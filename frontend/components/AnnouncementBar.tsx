"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

const messages = [
  { label: "Purity", text: "100% Certified Organic Harvests" },
  { label: "Boutique", text: "Complimentary Shipping over ₹999" },
  { label: "Direct", text: "Farm-to-Doorstep in 24-48 Hours" },
  { label: "Traditional", text: "Stone-ground & Hand-pounded" }
];

const AnnouncementBar = () => {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % messages.length);
        setIsVisible(true);
      }, 500);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary text-beige py-2.5 px-4 overflow-hidden border-b border-white/10 relative z-[100] shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
      <div className="container mx-auto flex justify-center items-center h-5">
        <div 
          className={cn(
            "flex items-center gap-3 transition-all duration-500 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          )}
        >
          <Sparkles size={12} className="text-accent/90" />
          <div className="flex items-center gap-3">
            <span className="text-[9px] font-body font-bold uppercase tracking-[0.3em] text-accent border-r border-white/20 pr-3 leading-none">
              {messages[index].label}
            </span>
            <span className="text-[9px] lg:text-[10px] font-body font-bold uppercase tracking-[0.2em] text-white/90 whitespace-nowrap">
              {messages[index].text}
            </span>
          </div>
          <Sparkles size={12} className="text-accent/90" />
        </div>
      </div>
      
      {/* Subtle decorative lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-50" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/10 to-transparent opacity-30" />
    </div>
  );
};

export default AnnouncementBar;
