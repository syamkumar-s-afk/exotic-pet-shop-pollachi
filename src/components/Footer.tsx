import React from 'react';
import { 
  Heart,
  Phone, 
  MapPin, 
  Clock, 
  Share2, 
  Instagram, 
  Youtube, 
  Facebook,
  Sparkles
} from 'lucide-react';
import { CONTACT_DATA } from '../data';

interface FooterProps {
  onNavigate: (viewId: string) => void;
  onSetCategory: (catId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSetCategory }) => {
  
  const handleCategoryNav = (catId: string) => {
    onSetCategory(catId);
    onNavigate('catalog');
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Exotic Pets World Pollachi',
          text: 'Check out this amazing exotic pets store based in Pollachi, Tamil Nadu!',
          url: window.location.href
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert("Client website link copied to clipboard! Share it with other pet lovers.");
      }
    } catch (e) {
      // safe fallback
    }
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-secondary-container/20 mt-auto">
      {/* 5-Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
        
        {/* Column 1: Brand details & bio description */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center font-bold text-white shrink-0">
              EP
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-tight text-white leading-tight">Exotic Pets</h4>
              <p className="text-[10px] text-white/75 uppercase tracking-widest font-semibold">World Pollachi</p>
            </div>
          </div>
          <p className="text-xs text-white/80 leading-relaxed">
            Your premium, trusted destination for healthy exotic birds, champion-breed puppies, robust aquatics, accessories, and expert care advice in Pollachi.
          </p>
          
          {/* Social shares */}
          <div className="flex gap-3 pt-2">
            <button 
              onClick={handleShare}
              className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
              title="Share Page"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h5 className="font-bold text-xs uppercase tracking-wider text-secondary-container">
            Quick Links
          </h5>
          <ul className="space-y-2 text-xs text-white/80">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-secondary-container transition-colors">
                Home Page
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('catalog')} className="hover:text-secondary-container transition-colors">
                Available Items
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-secondary-container transition-colors">
                Care Programs
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-secondary-container transition-colors">
                Contact & Visit Us
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Our Pets Shortcuts */}
        <div className="space-y-4">
          <h5 className="font-bold text-xs uppercase tracking-wider text-secondary-container">
            Exotic Companions
          </h5>
          <ul className="space-y-2 text-xs text-white/80">
            <li>
              <button onClick={() => handleCategoryNav('birds')} className="hover:text-secondary-container transition-colors">
                Exotic Birds & Parrots
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav('puppies')} className="hover:text-secondary-container transition-colors">
                Vaccinated Puppies
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav('aquarium')} className="hover:text-secondary-container transition-colors">
                Freshwater Aquatics
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav('smallpets')} className="hover:text-secondary-container transition-colors">
                Syrian Hamsters
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Supplies & Products */}
        <div className="space-y-4">
          <h5 className="font-bold text-xs uppercase tracking-wider text-secondary-container">
            Premium Supplies
          </h5>
          <ul className="space-y-2 text-xs text-white/80">
            <li>
              <button onClick={() => handleCategoryNav('petfood')} className="hover:text-secondary-container transition-colors">
                Pet Food & Kibble
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav('accessories')} className="hover:text-secondary-container transition-colors">
                Enrichment Collars & Toys
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav('medicines')} className="hover:text-secondary-container transition-colors">
                Vitamins & Deworming
              </button>
            </li>
          </ul>
        </div>

        {/* Column 5: Full Contact elements */}
        <div className="space-y-4">
          <h5 className="font-bold text-xs uppercase tracking-wider text-secondary-container">
            Contact Desk
          </h5>
          <ul className="space-y-3.5 text-xs text-white/80">
            <li className="flex gap-2 items-start">
              <Phone className="w-4.5 h-4.5 text-secondary-container shrink-0 mt-0.5" />
              <a href={`tel:${CONTACT_DATA.phone}`} className="hover:underline">
                {CONTACT_DATA.phone}
              </a>
            </li>
            <li className="flex gap-2 items-start">
              <MapPin className="w-4.5 h-4.5 text-secondary-container shrink-0 mt-0.5" />
              <span className="leading-snug">{CONTACT_DATA.address}</span>
            </li>
            <li className="flex gap-2 items-start">
              <Clock className="w-4.5 h-4.5 text-secondary-container shrink-0 mt-0.5" />
              <span>{CONTACT_DATA.hours}</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Bottom Accent Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/70">
        <p>© 2026 Exotic Pets World Pollachi. All rights reserved.</p>
        <p className="flex items-center gap-1">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-bounce" />
          <span>for pets and their people in Tamil Nadu.</span>
        </p>
      </div>
    </footer>
  );
};
