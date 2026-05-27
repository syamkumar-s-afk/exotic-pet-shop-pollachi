import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  MessageSquare,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { CONTACT_DATA } from '../data';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  currentView, 
  onNavigate, 
  cartCount, 
  onOpenCart 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'catalog', label: 'Pets & Products' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
  };

  const directWhatsAppInquiry = () => {
    const text = encodeURIComponent("Hello Exotic Pets World Pollachi! I am visiting your website and would like to ask some questions.");
    window.open(`https://wa.me/${CONTACT_DATA.whatsappNumber.replace('+', '')}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Layer 1: Top Bar (Business & Contact details) */}
      <div className="bg-primary text-white py-2 px-6 hidden md:block border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-medium tracking-wide">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-secondary-container" />
            <span>Welcome to Exotic Pets World Pollachi!</span>
          </div>
          <div className="flex items-center gap-6">
            <a 
              href={`tel:${CONTACT_DATA.phone}`} 
              className="flex items-center gap-1.5 hover:text-secondary-container transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{CONTACT_DATA.phone}</span>
            </a>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{CONTACT_DATA.address.split(',')[0] + ', Mahalingapuram, Pollachi'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{CONTACT_DATA.hours}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 2: Main Navigation Bar */}
      <nav className="bg-surface-bright sticky top-0 z-40 border-b border-outline-variant/30 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          
          {/* Logo Brand */}
          <button 
            onClick={() => handleLinkClick('home')} 
            className="flex items-center gap-3 text-left focus:outline-none group"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-container bg-surface-container flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="text-xl font-bold text-primary">EP</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-xl text-primary tracking-tight leading-tight">
                Exotic Pets
              </span>
              <span className="text-[11px] uppercase tracking-widest text-on-surface-variant font-semibold">
                World Pollachi
              </span>
            </div>
          </button>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex h-full items-center gap-8 font-medium">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative h-20 px-1 flex items-center transition-all focus:outline-none text-sm ${
                    isActive 
                      ? 'text-primary font-bold border-b-2 border-primary' 
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            {/* Shopping Cart / Collective Enquiry Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-lg border border-outline-variant hover:bg-surface-container transition-colors focus:outline-none"
              title="View your booking enquiry list"
            >
              <ShoppingBag className="w-5 h-5 text-on-surface" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center scale-95 animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Main WhatsApp CTA */}
            <button
              onClick={directWhatsAppInquiry}
              className="bg-secondary text-white py-2.5 px-5 rounded-lg text-xs md:text-sm font-semibold flex items-center gap-2 hover:bg-primary transition-all active:scale-95 focus:outline-none"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp Us</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden rounded-lg border border-outline-variant hover:bg-surface-container transition-colors text-on-surface focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Layer 3: Breadcrumb Indicator */}
      <div className="bg-surface-container-low border-b border-outline-variant/30 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-on-surface-variant font-medium">
          <button 
            onClick={() => onNavigate('home')} 
            className="hover:text-primary transition-colors flex items-center gap-1"
          >
            Home
          </button>
          {currentView !== 'home' && (
            <>
              <span className="text-outline/40">/</span>
              <span className="text-primary font-semibold capitalize">
                {currentView === 'catalog' ? 'Available Pets & Products' : currentView}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Mobile Sidebar Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-black/40 backdrop-blur-sm">
          <div className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
            <div>
              <div className="flex justify-between items-center pb-6 border-b border-outline-variant">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold">
                    EP
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary">Exotic Pets</span>
                    <span className="text-[10px] text-on-surface-variant">World Pollachi</span>
                  </div>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container"
                >
                  <X className="w-5 h-5 text-on-surface" />
                </button>
              </div>

              <div className="flex flex-col gap-4 py-8">
                {navLinks.map((link) => {
                  const isActive = currentView === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleLinkClick(link.id)}
                      className={`text-left py-3 px-4 rounded-lg font-medium text-base transition-colors ${
                        isActive 
                          ? 'bg-surface-container text-primary font-bold' 
                          : 'text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-outline-variant pt-6 space-y-4 text-xs text-on-surface-variant">
              <p className="font-semibold text-primary">Exotic Pets World Pollachi</p>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary" />
                <span>{CONTACT_DATA.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary shrink-0" />
                <span>{CONTACT_DATA.address.split(',').slice(0,3).join(',')}</span>
              </div>
              <button 
                onClick={directWhatsAppInquiry}
                className="w-full bg-secondary text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                Chat on WhatsApp Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
