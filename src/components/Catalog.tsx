import React, { useState, useMemo } from 'react';
import { 
  Search, 
  X, 
  MessageSquare, 
  Plus, 
  Check, 
  Eye, 
  Sparkles, 
  Inbox, 
  Filter,
  ShoppingCart
} from 'lucide-react';
import { PetOrProduct } from '../types';
import { CATEGORIES, PETS_AND_PRODUCTS, CONTACT_DATA } from '../data';

interface CatalogProps {
  onAddItemToCart: (item: PetOrProduct) => void;
  cartItemIds: Set<string>;
}

export const Catalog: React.FC<CatalogProps> = ({ onAddItemToCart, cartItemIds }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'pet' | 'product'>('all');
  const [detailItem, setDetailItem] = useState<PetOrProduct | null>(null);

  // Filter items matching category, type, and search query
  const filteredCatalog = useMemo(() => {
    return PETS_AND_PRODUCTS.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.features.some(f => f.toLowerCase().includes(query));

      return matchesCategory && matchesType && matchesSearch;
    });
  }, [searchQuery, selectedCategory, typeFilter]);

  // Handle instant singular WhatsApp enquiry
  const handleSingleEnquiry = (item: PetOrProduct) => {
    const isPet = item.type === 'pet';
    const typeLabel = isPet ? 'exotic pet' : 'pet supply';
    const priceText = item.price ? ` priced at ${item.price}` : '';
    
    let text = `Hello Exotic Pets World Pollachi! I am highly interested in inquiring about your *${item.name}* (${typeLabel})${priceText}.\n\nIs this item currently available? Please provide booking guidelines. Thank you!`;
    
    const url = `https://wa.me/${CONTACT_DATA.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-10 py-6">
      
      {/* Search & Overview Top Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-surface-container/20 p-6 rounded-2xl border border-outline-variant/30">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span>Search & filters</span>
          </div>
          <h2 className="font-bold text-2xl md:text-3xl text-primary tracking-tight">
            Exotic Companions & Quality Supplies Catalog
          </h2>
          <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed">
            Search our curated selection of verified hand-tamed birds, championship-breed puppies, robust aquarium setups, and premium feeds. Instantly book collectively or chat one-on-one.
          </p>
        </div>

        {/* Dynamic promotional stat card */}
        <div className="lg:col-span-4 bg-primary text-white p-5 rounded-xl border border-primary-container space-y-3">
          <div className="flex justify-between items-center text-xs opacity-75">
            <span>QUICK STATISTICS</span>
            <span className="bg-secondary-container text-black font-semibold px-2 py-0.5 rounded text-[10px]">Active</span>
          </div>
          <div className="grid grid-cols-2 gap-4 divide-x divide-white/10 text-center">
            <div>
              <p className="font-bold text-2xl text-secondary-container">150+</p>
              <p className="text-[10px] uppercase opacity-75">Monthly Enquiries</p>
            </div>
            <div>
              <p className="font-bold text-2xl text-secondary-container">100%</p>
              <p className="text-[10px] uppercase opacity-75">Healthy Delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Filter Utilities */}
      <div className="bg-white p-5 rounded-xl border border-outline-variant/65 space-y-5">
        
        {/* Search Bar & Type Selection */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          
          {/* Real-time search query */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-on-surface-variant/70 animate-pulse" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search macaw, puppies, premium cat food, medicines..."
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-10 pr-9 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 hover:bg-surface-container rounded-full text-on-surface-variant"
                title="Clear Search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Type Filter Tabs (All vs Pets vs Products/Supplies) */}
          <div className="flex rounded-lg bg-surface-container-low p-1 border border-outline-variant/50 w-full md:w-auto shrink-0">
            {[
              { id: 'all', label: 'All Inventory' },
              { id: 'pet', label: 'Exotic Pets' },
              { id: 'product', label: 'Supplies & Medicines' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTypeFilter(tab.id as any)}
                className={`flex-1 md:flex-initial text-center px-4 py-1.5 rounded-md text-xs font-semibold tracking-tight transition-all focus:outline-none whitespace-nowrap ${
                  typeFilter === tab.id 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Scrolling Pills with icons */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
            <Filter className="w-3 h-3 text-secondary" />
            <span>Select Category</span>
          </label>
          <div className="flex overflow-x-auto no-scrollbar gap-2.5 pb-2">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all border focus:outline-none ${
                    isSelected 
                      ? 'bg-primary text-white border-primary shadow-sm' 
                      : 'bg-surface-container-low text-on-surface border-outline-variant/60 hover:border-primary hover:bg-white'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dynamic Results Count Status Line */}
      <div className="flex justify-between items-center text-xs text-on-surface-variant">
        <span>
          Showing <strong className="text-primary font-bold">{filteredCatalog.length}</strong> items of our active stock
        </span>
        {(searchQuery || selectedCategory !== 'all' || typeFilter !== 'all') && (
          <button 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setTypeFilter('all');
            }}
            className="text-primary font-bold hover:underline"
          >
            Reset All Filters
          </button>
        )}
      </div>

      {/* Product Catalog Grid Layout - Custom styled flat cards */}
      {filteredCatalog.length === 0 ? (
        <div className="bg-white rounded-xl border border-outline-variant p-16 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-surface-container mx-auto flex items-center justify-center">
            <Inbox className="w-8 h-8 text-outline" />
          </div>
          <div className="space-y-1">
            <p className="font-bold text-base text-on-surface">No Catalog Items Match Your Search</p>
            <p className="text-sm text-on-surface-variant max-w-md mx-auto">
              Try adjusting your query, selecting 'All Items' category, or exploring different dog/bird feed terms!
            </p>
          </div>
          <button 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setTypeFilter('all');
            }}
            className="bg-primary text-white px-5 py-2 rounded-lg text-xs font-semibold hover:bg-secondary transition-colors"
          >
            Clear All Constraints
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {filteredCatalog.map((item) => {
            const hasAdded = cartItemIds.has(item.id);
            return (
              <div 
                key={item.id} 
                className="bg-white border border-outline-variant rounded-xl overflow-hidden flex flex-col group hover:border-primary transition-all duration-200"
              >
                {/* Media frame */}
                <div className="aspect-square bg-surface-container-low overflow-hidden relative p-4 flex items-center justify-center">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-104 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill Tag floating */}
                  <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-sm border border-outline-variant/60 text-primary px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                    {item.categoryLabel}
                  </span>

                  {/* Stock tag */}
                  {item.isAvailable ? (
                    <span className="absolute top-2.5 right-2.5 bg-primary/10 text-primary-container px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase">
                      In Stock
                    </span>
                  ) : (
                    <span className="absolute top-2.5 right-2.5 bg-error/10 text-error px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase">
                      Sold out
                    </span>
                  )}
                </div>

                {/* Content body */}
                <div className="p-4 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm tracking-tight text-on-surface line-clamp-1 group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {/* Catalog Price or status label */}
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-on-surface-variant font-bold uppercase">Estimated Value</span>
                      <span className="font-bold text-sm text-primary">{item.price || 'Ask on Chat'}</span>
                    </div>

                    {/* Features checklist highlights */}
                    <div className="flex flex-wrap gap-1 min-h-[16px]">
                      {item.features.slice(0, 2).map((feat, idx) => (
                        <span key={idx} className="bg-surface-container text-on-surface-variant px-1.5 py-0.5 rounded text-[9px] font-medium whitespace-nowrap">
                          {feat}
                        </span>
                      ))}
                    </div>

                    {/* Compact Interactive Triggers */}
                    <div className="space-y-1.5">
                      {/* WhatsApp Enquiry Button */}
                      <button
                        onClick={() => handleSingleEnquiry(item)}
                        className="w-full bg-secondary text-white py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-primary transition-colors focus:outline-none"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Enquire Now</span>
                      </button>

                      {/* Details / Add to Booking double actions */}
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          onClick={() => setDetailItem(item)}
                          className="py-1.5 bg-surface-container-low text-on-surface hover:bg-surface-container-high rounded text-[11px] font-semibold flex items-center justify-center gap-1 focus:outline-none transition-colors border border-outline-variant/40"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Specs</span>
                        </button>

                        <button
                          onClick={() => onAddItemToCart(item)}
                          className={`py-1.5 rounded text-[11px] font-semibold flex items-center justify-center gap-1 transition-all focus:outline-none ${
                            hasAdded 
                              ? 'bg-primary text-white font-bold' 
                              : 'bg-white text-primary hover:bg-primary/5 border border-primary/30'
                          }`}
                        >
                          {hasAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3 h-3 text-primary" />}
                          <span>{hasAdded ? 'Added' : 'Book'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Item Detail Dynamic Modal */}
      {detailItem && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
            
            {/* Modal header/hero cover */}
            <div className="bg-surface-container-low p-6 flex flex-col md:flex-row gap-6 relative border-b border-outline-variant">
              
              {/* Product Close */}
              <button 
                onClick={() => setDetailItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white border border-outline-variant hover:bg-surface-container transition-colors z-10"
              >
                <X className="w-4 h-4 text-on-surface" />
              </button>

              <div className="w-44 h-44 rounded-xl overflow-hidden bg-white shrink-0 p-3 shadow-inner border border-outline-variant flex items-center justify-center mx-auto md:mx-0">
                <img 
                  src={detailItem.image} 
                  alt={detailItem.name} 
                  className="max-h-full max-w-full object-contain mix-blend-multiply" 
                />
              </div>

              <div className="space-y-2 flex-grow text-center md:text-left pt-2">
                <span className="text-[10px] font-bold text-secondary uppercase bg-secondary-container/30 px-2 py-0.5 rounded">
                  {detailItem.categoryLabel}
                </span>
                <h3 className="font-bold text-xl md:text-2xl text-primary leading-tight">
                  {detailItem.name}
                </h3>
                <p className="text-sm font-semibold text-primary block pt-1">
                  Estimated Value: {detailItem.price || 'Ask on Chat'}
                </p>
                <div className="flex flex-wrap gap-1.5 justify-center md:justify-start pt-1.5">
                  <span className="bg-primary/10 text-primary-container px-2 py-0.5 rounded text-[10px] font-semibold uppercase">
                    Pollachi Region Delivery
                  </span>
                  <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded text-[10px] font-medium">
                    Veterinary Audited
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Body & Tabulated Data */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              
              {/* Detailed Description */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-on-surface-variant">General Presentation</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {detailItem.description} This profile has been verified by the staff at Exotic Pets World. We validate all health standards, active behavior, deworming calendars, and feed habits to provide complete safety and integration support.
                </p>
              </div>

              {/* Specifications checklist Table */}
              {detailItem.specs && detailItem.specs.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-on-surface-variant">Specifications & Environment</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {detailItem.specs.map((spec, sidx) => (
                      <div key={sidx} className="bg-surface-container-low p-2.5 rounded border border-outline-variant/30 flex justify-between text-xs">
                        <span className="text-on-surface-variant font-medium">{spec.label}</span>
                        <span className="text-on-surface font-bold text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Benefits feature list tags */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-on-surface-variant">Core Characteristics</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {detailItem.features.map((feat, fidx) => (
                    <div key={fidx} className="flex items-center gap-2 text-on-surface">
                      <div className="h-4 w-4 rounded-full bg-secondary-container/45 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-secondary" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal footer prompt actions */}
            <div className="p-5 border-t border-outline-variant bg-surface-container-low flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  handleSingleEnquiry(detailItem);
                  setDetailItem(null);
                }}
                className="flex-1 bg-secondary text-white py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary"
              >
                <MessageSquare className="w-4.5 h-4.5" />
                <span>Instant Enquiry on WhatsApp</span>
              </button>

              <button
                onClick={() => {
                  onAddItemToCart(detailItem);
                  setDetailItem(null);
                }}
                className="flex-1 border border-primary text-primary hover:bg-primary/5 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <ShoppingCart className="w-4 h-4 text-primary" />
                <span>Add to Booking Enquiry</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
