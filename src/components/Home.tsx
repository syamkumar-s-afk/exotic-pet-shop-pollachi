import React, { useMemo } from 'react';
import { 
  Sparkles, 
  MessageSquare, 
  CheckCircle, 
  Heart, 
  ShieldCheck, 
  Eye, 
  ChevronRight,
  TrendingUp,
  Award,
  Users
} from 'lucide-react';
import { PETS_AND_PRODUCTS, SERVICES, CONTACT_DATA, CATEGORIES } from '../data';
import { PetOrProduct } from '../types';

interface HomeProps {
  onNavigate: (viewId: string) => void;
  onSetCategory: (catId: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onSetCategory }) => {
  
  // Spotlight three products/pets
  const spotlights = useMemo(() => {
    return PETS_AND_PRODUCTS.filter(item => 
      ['macaw-1', 'puppy-golden', 'fish-angelfish'].includes(item.id)
    );
  }, []);

  const handleCategoryClick = (catId: string) => {
    onSetCategory(catId);
    onNavigate('catalog');
  };

  const handleSpotlightInquiry = (item: PetOrProduct) => {
    const text = `Hello Exotic Pets World! I am interested in your spotlighted item *${item.name}* shown on your home page. Is it currently in stock?`;
    window.open(`https://wa.me/${CONTACT_DATA.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-16 py-6 font-sans">
      
      {/* Dynamic Main Hero Banner layout */}
      <div className="bg-gradient-to-br from-primary-container/10 via-background-custom to-white rounded-3xl overflow-hidden border border-outline-variant/40 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative">
        <div className="p-8 md:p-12 lg:col-span-7 flex flex-col justify-center space-y-6 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider w-fit">
            <Sparkles className="w-3.5 h-3.5 text-secondary" />
            <span>Pollachi's Premier Pet Showcase</span>
          </div>

          <h1 className="font-bold text-3.5xl md:text-5xl text-primary tracking-tight leading-tight">
            Healthy pets, trusted guidance, quality supplies.
          </h1>

          <p className="text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed">
            Welcome to Exotic Pets World Pollachi, Kannaki Street. We bring joy to families with perfectly hand-fed exotic avian species, healthy puppies, and active aquatics, backed by expert care plans.
          </p>

          <div className="flex flex-wrap gap-4 font-semibold text-xs tracking-wide">
            <div className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors">
              <CheckCircle className="w-4 h-4 text-secondary" />
              <span>Healthy & Verified Pets</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors">
              <CheckCircle className="w-4 h-4 text-secondary" />
              <span>In-Store Guidance Plans</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors">
              <CheckCircle className="w-4 h-4 text-secondary" />
              <span>Premium Food & Care Supplies</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => onNavigate('catalog')}
              className="bg-primary text-white py-3.5 px-8 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-secondary transition-all active:scale-95 shadow-md"
            >
              <span>Explore Available Store Catalog</span>
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
            
            <button
              onClick={() => onNavigate('contact')}
              className="border border-outline bg-white hover:bg-surface-container py-3.5 px-6 rounded-lg text-sm font-semibold text-on-surface flex items-center justify-center gap-2 transition-colors"
            >
              <span>Verify Location on Map</span>
            </button>
          </div>
        </div>

        {/* Hero Illustration image block */}
        <div className="lg:col-span-5 h-[340px] lg:h-auto relative overflow-hidden">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0kxPgr8V4iPatzKIgSyqhsPJpjl1JRS0VYeqyH_YpWwVtjwGPxzGHnmQ3K9k1R_Z9IvM_s2i9YZ_NrY4QcZWSKX1eMDu_nrnv95dLfr9FwZdaO5lk6fcHa4R84qwdFpjDXuFgQhW_MzaIWGx1nbQpFHWAqXCZ3k5TsQCaU4wfdJ0e8zo_Y5UGTLrj0mru1OLrREU47kdcV29hLr_gxsEkMa1evfuapZtY4mTPq-Tss5SnwOtlkqx_SXdOAiU7eEXjrsgxCGKsnC8" 
            alt="Golden Retriever with Cat Companion" 
            className="w-full h-full object-cover object-center scale-102 hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          {/* Subtle fade overlay on desktop to blend with white content blocks */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background-custom to-transparent"></div>
        </div>
      </div>

      {/* Grid of Categories cards */}
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h2 className="font-bold text-xl md:text-2xl text-primary tracking-tight">
              Aesthetic Categories
            </h2>
            <p className="text-xs text-on-surface-variant">
              Quickly navigate our premium handpicked sections: 
            </p>
          </div>
          <button 
            onClick={() => onNavigate('catalog')}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1 shrink-0"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.slice(1).map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="bg-white border border-outline-variant p-5 rounded-2xl text-center flex flex-col justify-center items-center gap-3 hover:border-primary transition-all duration-200 focus:outline-none group hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-2xl group-hover:bg-primary-container/15 transition-all">
                <span>{cat.icon}</span>
              </div>
              <span className="font-bold text-xs text-on-surface tracking-tight block">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Exotic Spotlights - Display-focused Showcase */}
      <div className="space-y-8 bg-surface-container/10 p-6 md:p-10 rounded-3xl border border-outline-variant/35">
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1 justify-center text-xs font-bold uppercase text-primary tracking-wide">
            <TrendingUp className="w-4.5 h-4.5 text-secondary" />
            <span>Exotic Spotlight Series</span>
          </div>
          <h2 className="font-bold text-2xl md:text-3xl text-primary tracking-tight">
            Our Most Premium Store Companions
          </h2>
          <p className="text-xs text-on-surface-variant">
            These exceptional specimens are carefully certified and ready to meet their lifelong families:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {spotlights.map((item) => (
            <div 
              key={item.id} 
              className="bg-white border border-outline-variant rounded-2xl overflow-hidden flex flex-col group hover:border-outline hover:shadow-lg transition-all duration-300"
            >
              {/* Media Container block */}
              <div className="aspect-video bg-surface-container-low overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500" 
                />
                <span className="absolute bottom-3 left-3 bg-white/95 text-primary text-[10px] font-bold px-2 py-0.5 rounded shadow">
                  ★ Popular Highlight
                </span>
              </div>

              {/* Content Block */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <h3 className="font-bold text-base text-on-surface group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex justify-between items-center text-xs border-y border-outline-variant/50 py-2">
                    <span className="text-on-surface-variant">Estimated Booking Value</span>
                    <strong className="text-primary font-bold text-sm">{item.price}</strong>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSpotlightInquiry(item)}
                      className="flex-1 bg-secondary text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-primary"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Inquiry</span>
                    </button>
                    
                    <button
                      onClick={() => onNavigate('catalog')}
                      className="border border-outline bg-white text-on-surface px-3 py-2 rounded-lg text-xs font-semibold hover:bg-surface-container"
                    >
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services summary card highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wider block">
              Continuous Welfare Programs
            </span>
            <h2 className="font-bold text-2xl md:text-3.5xl text-primary tracking-tight leading-tight">
              Expert Companion Care For Exotic Life After Adoption
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              We understand that caring for tropical birds, active puppy builds, and delicate aquascapes requires specialist routines. We offer scheduled consultation times, safe beak or nail clipping grooming, and cleanings for Pollachi tanks.
            </p>
          </div>

          <div className="space-y-3.5">
            {SERVICES.slice(0, 2).map((service) => (
              <div key={service.id} className="flex gap-4 p-4 rounded-xl border border-outline-variant/75 bg-white">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0 text-lg">
                  {service.icon === 'medical_services' ? '🩺' : '✂️'}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-on-surface">{service.name}</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5">{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate('services')}
            className="text-sm font-bold text-primary hover:underline flex items-center gap-1.5"
          >
            <span>Learn More About Welfare Services</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Brand values / High fidelity testimonials bento column */}
        <div className="bg-surface-container-low p-6 md:p-8 rounded-3xl border border-outline-variant/50 space-y-6">
          <h4 className="font-bold text-sm text-primary uppercase tracking-wider">
            Why Exotic Pets World Pollachi is Trusted
          </h4>

          <div className="space-y-5">
            {[
              {
                icon: ShieldCheck,
                title: 'Authorized Licensing & Records',
                text: 'All parrot species and small mammals comply with veterinary standards and registration certifications.'
              },
              {
                icon: Users,
                title: 'Active Community Adoption Support',
                text: 'Join over 500+ satisfied pet parents in Pollachi region who gain weekly taming advice or custom feeding plans.'
              },
              {
                icon: Award,
                title: 'Core Biosecurity Sterilization',
                text: 'Our Kannaki Street facilities maintain zero-germ isolation suites to keep newly bred youngsters healthy.'
              }
            ].map((box, bidx) => (
              <div key={bidx} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                  <box.icon className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h5 className="font-bold text-xs md:text-sm text-on-surface">{box.title}</h5>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{box.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Review Section */}
      <div className="space-y-6">
        <h3 className="font-bold text-xl text-primary text-center">What Happy Pet Owners Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: 'Arun Kumar',
              location: 'Mahalingapuram, Pollachi',
              review: 'Bought a Pair of Love Birds and a custom pinewood play gym. The birds are extremely active, and love the play gym on top of my table. Handlers gave wonderful support!',
              stars: '⭐⭐⭐⭐⭐'
            },
            {
              name: 'Priya Dharshini',
              location: 'Solavanallur, Pollachi',
              review: 'The Platinum Angelfish pair is so majestic. Exotic Pets World helped me balance my water chemistry and designed a natural bio-subtrate ecosystem. Truly pristine work!',
              stars: '⭐⭐⭐⭐⭐'
            },
            {
              name: 'Karthik Raja',
              location: 'Palakkad Road, Pollachi',
              review: 'Elite-breed Golden Retriever puppy is very friendly and active. The deworming records were perfectly structured and signed strictly. Best breeder shop.',
              stars: '⭐⭐⭐⭐⭐'
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-outline-variant space-y-3">
              <span className="block text-sm">{item.stars}</span>
              <p className="text-xs text-on-surface-variant italic leading-relaxed">"{item.review}"</p>
              <div className="pt-2 border-t border-outline-variant/50">
                <h5 className="text-xs font-bold text-on-surface">{item.name}</h5>
                <p className="text-[10px] text-on-surface-variant font-medium">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Contact Banner at Bottom */}
      <div className="bg-primary text-white p-8 md:p-10 rounded-3xl text-center space-y-6">
        <div className="space-y-2 max-w-2xl mx-auto">
          <h3 className="font-bold text-2xl md:text-3.5xl tracking-tight leading-tight">
            Ready to Welcome a New Companian Today?
          </h3>
          <p className="text-xs text-white/85 max-w-md mx-auto">
            Get personalized stock listings, real photos representing live birds or puppies over WhatsApp chat within minutes!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onNavigate('contact')}
            className="bg-secondary text-white hover:bg-secondary-container hover:text-black py-3 px-8 rounded-lg text-xs font-bold transition-colors"
          >
            <span>Visit Store Location</span>
          </button>
          
          <a
            href={`https://wa.me/${CONTACT_DATA.whatsappNumber.replace('+', '')}?text=Hello Exotic Pets World Pollachi! I am on your home page and would love to ask about your live companion availability of birds or puppies.`}
            target="_blank"
            rel="noreferrer"
            className="bg-white text-primary hover:bg-surface-container py-3 px-8 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-primary" />
            <span>Chat Instant with Experts</span>
          </a>
        </div>
      </div>

    </div>
  );
};
