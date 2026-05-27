import React, { useState } from 'react';
import { 
  Sparkles, 
  Check, 
  Clock, 
  DollarSign, 
  MessageSquare,
  BookmarkCheck,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { SERVICES, CONTACT_DATA } from '../data';
import { ServiceDetail } from '../types';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceDetail>(SERVICES[0]);

  const handleBookService = (service: ServiceDetail) => {
    const text = `Hello Exotic Pets World Pollachi! I am looking to book your professional service: *${service.name}*.\n\nCould you let me know the available time slots for this week? Thank you!`;
    const url = `https://wa.me/${CONTACT_DATA.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-12 py-6">
      
      {/* Intro Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-secondary" />
          <span>Professional Pet Care Desk</span>
        </div>
        <h2 className="font-bold text-3xl md:text-4xl text-primary tracking-tight">
          Specialized Services to Keep Your Pets High-Spirited
        </h2>
        <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
          At Exotic Pets World, our responsibility persists long after you welcome a companion. We provide certified assessment consultation, modern grooming, and deep aquatic ecosystem services.
        </p>
      </div>

      {/* Services Grid & Details tab combo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: List of services */}
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
            Available Programs
          </p>
          <div className="space-y-3">
            {SERVICES.map((service) => {
              const isActive = selectedService.id === service.id;
              return (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-150 focus:outline-none flex gap-4 items-center justify-between ${
                    isActive 
                      ? 'bg-primary text-white border-primary shadow-md' 
                      : 'bg-white text-on-surface border-outline-variant/65 hover:border-primary'
                  }`}
                >
                  <div className="flex gap-4 items-center">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 font-bold text-xl ${
                      isActive ? 'bg-white/10 text-white' : 'bg-surface-container text-primary'
                    }`}>
                      <span>{service.icon === 'medical_services' ? '🩺' : service.icon === 'content_cut' ? '✂️' : service.icon === 'forum' ? '🗣️' : '💧'}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm md:text-base leading-snug">
                        {service.name}
                      </h4>
                      <p className={`text-xs mt-0.5 line-clamp-1 ${
                        isActive ? 'text-white/80' : 'text-on-surface-variant'
                      }`}>
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isActive ? 'text-white translate-x-1' : 'text-on-surface-variant'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Quick trust metrics banner */}
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/40 flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 text-secondary shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h5 className="font-bold text-xs uppercase tracking-wide text-primary">Pollachis Trusted Care Desk</h5>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                All handlers are certified in avian biology and dog behavior, using sterilized equipment only.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Dynamic selected service overview profile details */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/70 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-outline-variant">
            <div className="space-y-1">
              <span className="bg-secondary-container text-secondary font-bold text-[9px] px-2 py-0.5 rounded tracking-wider uppercase">
                Active Program
              </span>
              <h3 className="font-bold text-xl md:text-2xl text-primary">
                {selectedService.name}
              </h3>
            </div>
            
            {/* Rates & Duration badges */}
            <div className="flex gap-2 text-xs font-semibold shrink-0">
              <div className="bg-surface-container px-3 py-1.5 rounded flex items-center gap-1.5 border border-outline-variant/30 text-on-surface">
                <Clock className="w-3.5 h-3.5 text-secondary" />
                <span>{selectedService.duration}</span>
              </div>
              <div className="bg-primary/5 px-3 py-1.5 rounded flex items-center gap-1.5 border border-primary/20 text-primary">
                <DollarSign className="w-3.5 h-3.5 text-secondary" />
                <span>{selectedService.estimatedPrice}</span>
              </div>
            </div>
          </div>

          {/* Deep Description */}
          <div className="space-y-3">
            <h5 className="font-bold text-xs uppercase tracking-wider text-on-surface-variant">
              Program Operations Profile
            </h5>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {selectedService.longDescription}
            </p>
          </div>

          {/* Key Program Benefits Checklist */}
          <div className="space-y-3">
            <h5 className="font-bold text-xs uppercase tracking-wider text-on-surface-variant">
              What Is Included/Guaranteed
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedService.benefits.map((benefit, bidx) => (
                <div 
                  key={bidx} 
                  className="bg-surface-container-low p-3 rounded-lg border border-outline-variant/30 flex gap-2.5 items-center text-xs"
                >
                  <div className="w-5 h-5 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-on-surface font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Call to action booking via WhatsApp */}
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/50 space-y-4">
            <div className="space-y-1">
              <h5 className="font-bold text-sm text-primary flex items-center gap-1.5">
                <BookmarkCheck className="w-4.5 h-4.5 text-secondary" />
                Want to book this Care Program?
              </h5>
              <p className="text-xs text-on-surface-variant">
                Confirm your slot by tapping the button. A booking assistant will secure your space and offer directions to Kannaki Street.
              </p>
            </div>
            
            <button
              onClick={() => handleBookService(selectedService)}
              className="w-full sm:w-auto bg-primary text-white py-3 px-6 rounded-lg text-xs font-bold leading-none flex items-center justify-center gap-2.5 hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
            >
              <MessageSquare className="w-4.5 h-4.5" />
              <span>Request Booking slot via WhatsApp</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
