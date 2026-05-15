import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Instagram, Twitter, Facebook, Youtube, Linkedin, ArrowRight, ShieldCheck, Leaf, Truck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-beige pt-20 pb-12">
      <div className="container mx-auto px-4 lg:px-12">
        {/* Newsletter & Trust Markers Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 bg-white/5 rounded-3xl p-8 lg:p-12 mb-20 border border-white/10">
          <div className="max-w-xl">
            <h3 className="text-3xl md:text-4xl font-heading text-white mb-4">Join Our Community</h3>
            <p className="text-beige/60 font-body leading-relaxed text-sm md:text-base">
              Subscribe to our journal for the latest harvest updates, sustainable farming insights, and exclusive boutique offers straight to your inbox. Be part of the organic revolution.
            </p>
          </div>
          <div className="w-full lg:w-auto flex-1 max-w-md flex flex-col gap-6">
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Enter your email address..." 
                className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors font-body px-2"
              />
              <button className="absolute right-0 bottom-4 text-accent group-focus-within:text-white hover:text-white transition-colors flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest">
                Subscribe <ArrowRight size={14} />
              </button>
            </div>
            <div className="flex items-center gap-6 text-beige/50 text-[10px] font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2"><Leaf size={14} className="text-accent" /> Organic</span>
              <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-accent" /> Verified</span>
              <span className="flex items-center gap-2"><Truck size={14} className="text-accent" /> Fast Delivery</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12 border-b border-white/5 pb-24 mb-12">
          
          {/* Brand Section */}
          <div className="flex flex-col gap-8">
            <Link href="/" className="flex flex-col group">
              <Image 
                src="/images/krishiunnati.png" 
                alt="Krishi Unnati Logo" 
                width={200} 
                height={70} 
                className="h-14 w-auto object-contain mb-2 brightness-0 invert"
              />
            </Link>
            <p className="text-beige/60 text-sm leading-relaxed font-body max-w-xs">
              Honoring the timeless traditions of Indian farming, we bring you the finest organic harvests. Rooted in sustainability, nurtured with care, and delivered with absolute integrity.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-110">
                <Instagram size={14} />
              </a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-110">
                <Facebook size={14} />
              </a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-110">
                <Twitter size={14} />
              </a>
              <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-110">
                <Youtube size={14} />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-110">
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-sm font-body font-bold uppercase tracking-[0.3em] mb-10 text-accent/80">Collections</h4>
            <ul className="flex flex-col gap-5 text-sm font-medium">
              <li><Link href="/shop/rice" className="text-beige/60 hover:text-accent transition-colors">Rice & Grains</Link></li>
              <li><Link href="/shop/spices" className="text-beige/60 hover:text-accent transition-colors">Stone-ground Spices</Link></li>
              <li><Link href="/shop/oils" className="text-beige/60 hover:text-accent transition-colors">Wooden Ghani Oils</Link></li>
              <li><Link href="/shop/millets" className="text-beige/60 hover:text-accent transition-colors">Heritage Millets</Link></li>
              <li><Link href="/shop/groceries" className="text-beige/60 hover:text-accent transition-colors">Daily Essentials</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-body font-bold uppercase tracking-[0.3em] mb-10 text-accent/80">Company</h4>
            <ul className="flex flex-col gap-5 text-sm font-medium">
              <li><Link href="/our-farm" className="text-beige/60 hover:text-accent transition-colors">Our Farm Story</Link></li>
              <li><Link href="/services" className="text-beige/60 hover:text-accent transition-colors">Gardening Services</Link></li>
              <li><Link href="/farmers" className="text-beige/60 hover:text-accent transition-colors">Farmer Community</Link></li>
              <li><Link href="/blogs" className="text-beige/60 hover:text-accent transition-colors">Journal</Link></li>
              <li><Link href="/contact" className="text-beige/60 hover:text-accent transition-colors">Get in Touch</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-body font-bold uppercase tracking-[0.3em] mb-10 text-accent/80">Concierge</h4>
            <ul className="flex flex-col gap-8 text-sm">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                  <MapPin size={18} className="text-accent group-hover:text-white" />
                </div>
                <span className="text-beige/60 leading-relaxed font-body">
                  Krishi Unnati Estate,<br />
                  Jubilee Hills, Hyderabad,<br />Telangana - 500033
                </span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                  <Phone size={18} className="text-accent group-hover:text-white" />
                </div>
                <span className="text-beige/60 font-body">+91 40 2355 9999</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                  <Mail size={18} className="text-accent group-hover:text-white" />
                </div>
                <span className="text-beige/60 font-body">concierge@krishiunnati.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] uppercase tracking-[0.4em] font-bold text-beige/30 font-body">
          <p>© 2026 KrishiUnnati Private Limited. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
            <Link href="/shipping" className="hover:text-accent transition-colors">Shipping Info</Link>
            <Link href="/refund" className="hover:text-accent transition-colors">Refund Policy</Link>
            <Link href="/faq" className="hover:text-accent transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
