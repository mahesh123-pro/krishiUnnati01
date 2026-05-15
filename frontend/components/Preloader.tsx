"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    // Remove from DOM after exit animation
    const renderTimer = setTimeout(() => {
      setShouldRender(false);
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(renderTimer);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div className={cn(
      "fixed inset-0 z-[100] flex items-center justify-center bg-cream transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
      !loading ? "opacity-0 pointer-events-none scale-110" : "opacity-100"
    )}>
      <div className="relative flex flex-col items-center">
        {/* Animated Rings */}
        <div className="absolute inset-0 -m-20 pointer-events-none">
          <div className={cn(
            "w-[400px] h-[400px] rounded-full border border-primary/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-[3s]",
            loading ? "scale-100 rotate-180" : "scale-150 rotate-0"
          )} />
          <div className={cn(
            "w-[300px] h-[300px] rounded-full border border-accent/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-[2.5s]",
            loading ? "scale-100 -rotate-180" : "scale-125 rotate-0"
          )} />
        </div>

        {/* Logo Container */}
        <div className={cn(
          "relative z-10 transition-all duration-1000 transform",
          loading ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
        )}>
          <Image 
            src="/images/krishiunnati.png" 
            alt="Krishi Unnati" 
            width={300} 
            height={100} 
            className="h-24 w-auto object-contain"
            priority
          />
        </div>

        {/* Loading Bar */}
        <div className="mt-12 w-48 h-[1px] bg-primary/5 relative overflow-hidden rounded-full">
          <div className={cn(
            "absolute inset-0 bg-accent transition-all duration-[2s] ease-in-out origin-left",
            loading ? "scale-x-100" : "scale-x-0"
          )} />
        </div>

        {/* Text Snippet */}
        <p className={cn(
          "mt-8 text-[10px] font-bold uppercase tracking-[0.5em] text-primary/30 transition-all duration-1000 delay-300",
          loading ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}>
          Nurturing Purity
        </p>
      </div>
    </div>
  );
};

export default Preloader;
