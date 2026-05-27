import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  HelpCircle, 
  FileText,
  User,
  CheckCircle,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { CONTACT_DATA } from '../data';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    petInterest: 'Birds',
    enquiryType: 'Buying Companion',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) {
      alert("Please fill in your name and message details!");
      return;
    }

    // Build perfect formatted message string
    const text = `*Exotic Pets World Pollachi - New Inquiry*\n\n` +
                 `*Name:* ${formData.name}\n` +
                 `*Subject of Interest:* ${formData.petInterest}\n` +
                 `*Enquiry Intent:* ${formData.enquiryType}\n` +
                 `*Detailed Message:*\n${formData.message}\n\n` +
                 `_Submitted from client website directory_`;

    const url = `https://wa.me/${CONTACT_DATA.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setIsSubmitted(true);

    // Reset form states
    setFormData({
      name: '',
      petInterest: 'Birds',
      enquiryType: 'Buying Companion',
      message: ''
    });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="space-y-12 py-6">
      
      {/* Intro Header */}
      <div className="space-y-3">
        <h2 className="font-bold text-3xl md:text-4xl text-primary tracking-tight">
          Connect with Our Pollachi Shop
        </h2>
        <p className="text-sm md:text-base text-on-surface-variant max-w-3xl leading-relaxed">
          Whether you are looking for specific hand-fed macaw mutations, healthy puppies, customized aquarium designs, or high-potency bird feed, our experts are highly ready to respond!
        </p>
      </div>

      {/* Two Column details setup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Core Address, visits, guidelines */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-2xl border border-outline-variant p-6 space-y-6">
            <h3 className="font-bold text-lg text-primary border-b border-outline-variant/60 pb-3">
              Store Information
            </h3>

            <div className="space-y-5">
              
              {/* Visit Store */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-xs text-on-surface-variant uppercase tracking-wider">Our Store Address</p>
                  <p className="text-sm font-semibold text-on-surface leading-snug">
                    {CONTACT_DATA.address}
                  </p>
                  <p className="text-xs text-on-surface-variant">Near Mahalingapuram Main Park, Pollachi</p>
                </div>
              </div>

              {/* Call support */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-xs text-on-surface-variant uppercase tracking-wider">Voice Hotlines</p>
                  <a 
                    href={`tel:${CONTACT_DATA.phone}`} 
                    className="text-sm font-extrabold text-primary hover:underline block"
                  >
                    {CONTACT_DATA.phone}
                  </a>
                  <p className="text-xs text-on-surface-variant">Call for instant stock status</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-xs text-on-surface-variant uppercase tracking-wider">Open Hours</p>
                  <p className="text-sm font-semibold text-on-surface">{CONTACT_DATA.hours}</p>
                  <p className="text-xs text-on-surface-variant">Open on Saturdays, Sundays, and public holidays</p>
                </div>
              </div>

              {/* Electronic Mail */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-xs text-on-surface-variant uppercase tracking-wider">Electronic Mail</p>
                  <a 
                    href={`mailto:${CONTACT_DATA.email}`} 
                    className="text-sm font-semibold text-on-surface hover:underline break-all block"
                  >
                    {CONTACT_DATA.email}
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Quick FAQ / Guidance callout */}
          <div className="bg-surface-container p-6 rounded-2xl border border-outline-variant/60 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-primary flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-secondary" />
              Pre-visit Information
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              We highly recommend calling us at <strong className="text-primary font-bold">{CONTACT_DATA.phone}</strong> before visiting to confirm active live inventories, as exotic pets and specialty puppies tend to get adopted quickly by regional enthusiasts.
            </p>
          </div>

        </div>

        {/* Right Column: Interaction Form & Live Interactive Map */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-white rounded-2xl border border-outline-variant p-6 space-y-6">
            <h3 className="font-bold text-lg text-primary border-b border-outline-variant/60 pb-3">
              Direct Contact & Custom Enquiry
            </h3>

            {isSubmitted && (
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl flex items-center gap-3 text-sm text-primary animate-in fade-in duration-300">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span>Enquiry text has been loaded successfuly, transferring you to your WhatsApp!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Your Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wide flex items-center gap-1">
                    <User className="w-3 h-3 text-secondary" />
                    <span>Your Full Name</span>
                  </label>
                  <input 
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="E.g., Siva Prakash" 
                    className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm text-on-surface outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>

                {/* Pet Interest choice */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wide flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-secondary" />
                    <span>Interest Domain</span>
                  </label>
                  <select 
                    value={formData.petInterest}
                    onChange={(e) => setFormData({ ...formData, petInterest: e.target.value })}
                    className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm text-on-surface outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                  >
                    <option value="Birds">Exotic Birds & Parrets</option>
                    <option value="Puppies">Healthy Puppies</option>
                    <option value="Aquarium">Aquariums & Schooling Fish</option>
                    <option value="Petfood">Premium Feeds</option>
                    <option value="Medicines">Veterinary Medicines</option>
                    <option value="Accessories">Cages & Toys</option>
                  </select>
                </div>
              </div>

              {/* Enquiry Target intent */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wide flex items-center gap-1">
                  <FileText className="w-3 h-3 text-secondary" />
                  <span>Your Booking / Query Intent</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Buying Companion',
                    'Stock Availability Check',
                    'Diet / Medical Advice',
                    'Book Grooming / Consult'
                  ].map((option) => {
                    const isSelected = formData.enquiryType === option;
                    return (
                      <button
                        type="button"
                        key={option}
                        onClick={() => setFormData({ ...formData, enquiryType: option })}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all border focus:outline-none ${
                          isSelected 
                            ? 'bg-primary text-white border-primary' 
                            : 'bg-surface-container-low text-on-surface border-outline-variant/70 hover:border-primary'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detailed message */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wide">
                  Your message block
                </label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what you are looking for (e.g. hand-fed Macaw babies, vaccination cards, cage dimensions...)"
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm text-on-surface outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                />
              </div>

              {/* Submit Trigger linking to custom WhatsApp */}
              <button
                type="submit"
                className="w-full bg-secondary text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-primary transition-colors focus:outline-none"
              >
                <Send className="w-4 h-4 text-white" />
                <span>Submit to WhatsApp Messenger</span>
              </button>
            </form>
          </div>

          {/* Interactive Map Block */}
          <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden p-3 space-y-3">
            <div className="flex justify-between items-center px-3 pt-2 text-xs">
              <span className="font-bold text-primary flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-secondary" />
                Mahalingapuram, Pollachi Location Grid
              </span>
              <a 
                href="https://maps.google.com/?q=Kannaki%20Street,%20Mahalingapuram,%20Pollachi" 
                target="_blank" 
                rel="noreferrer"
                className="text-secondary font-semibold hover:underline flex items-center gap-1"
              >
                <span>Google Maps</span>
                <MessageSquare className="w-3 h-3 text-secondary" />
              </a>
            </div>

            <div className="h-72 w-full rounded-xl overflow-hidden border border-outline-variant">
              <iframe 
                title="Exotic Pets World Pollachi Map"
                src={CONTACT_DATA.embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
