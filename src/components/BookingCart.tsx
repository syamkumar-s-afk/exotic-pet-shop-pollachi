import React from 'react';
import { 
  X, 
  Minus, 
  Plus, 
  Trash2, 
  Send, 
  ShoppingBag, 
  CheckCircle, 
  HelpCircle 
} from 'lucide-react';
import { BookingCartItem } from '../types';
import { CONTACT_DATA } from '../data';

interface BookingCartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: BookingCartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const BookingCart: React.FC<BookingCartProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  if (!isOpen) return null;

  const handleSendWhatsApp = () => {
    if (cartItems.length === 0) return;

    let messageHead = `*Exotic Pets World Pollachi - Booking Enquiry*\n\nHello, I would like to inquire about the availability / booking of the following catalog items:\n\n`;
    
    const messageBody = cartItems.map((item, idx) => {
      const typeLabel = item.item.type === 'pet' ? '🐾 Pet' : '📦 Supply';
      const priceText = item.item.price ? ` (${item.item.price})` : '';
      return `${idx + 1}. *${item.item.name}* [${typeLabel}] \n   Qty: ${item.quantity} units${priceText}`;
    }).join('\n\n');

    const messageFoot = `\n\nPlease let me know the pricing/availability status. Thank you!`;
    const fullMessage = encodeURIComponent(messageHead + messageBody + messageFoot);
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/${CONTACT_DATA.whatsappNumber.replace('+', '')}?text=${fullMessage}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between h-full animate-in slide-in-from-right duration-300">
          
          {/* Drawer Header */}
          <div className="px-6 py-5 border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-lg text-primary">Your Booking List</h2>
              {cartItems.length > 0 && (
                <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
                  {cartItems.reduce((acc, curr) => acc + curr.quantity, 0)} items
                </span>
              )}
            </div>
            <button 
              onClick={onClose} 
              className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container transition-colors"
            >
              <X className="w-5 h-5 text-on-surface" />
            </button>
          </div>

          {/* Drawer Main Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-center p-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 text-outline" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-on-surface text-base">Your Booking is Empty</h3>
                  <p className="text-sm text-on-surface-variant max-w-xs">
                    Browse our birds, puppies, aquatics, and premium supplies to populate your booking enquiry!
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant">Review chosen pets/products below:</span>
                  <button 
                    onClick={onClearCart} 
                    className="text-error font-medium hover:underline flex items-center gap-1.5"
                  >
                    Clear All
                  </button>
                </div>

                <div className="divide-y divide-outline-variant/55">
                  {cartItems.map(({ item, quantity }) => (
                    <div key={item.id} className="py-4 flex gap-4 items-start first:pt-0 last:pb-0">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container shrink-0 border border-outline-variant">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      
                      <div className="flex-1 space-y-1.5">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-sm text-on-surface leading-tight line-clamp-1 pr-2">
                            {item.name}
                          </h4>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1 rounded text-on-surface-variant hover:text-error hover:bg-error/5 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="text-xs text-on-surface-variant flex items-center gap-2">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            item.type === 'pet' ? 'bg-indigo-50 text-indigo-700' : 'bg-green-50 text-green-700'
                          }`}>
                            {item.categoryLabel}
                          </span>
                          {item.price && <span className="font-bold text-primary">{item.price}</span>}
                        </div>

                        {/* Quantity Counter */}
                        <div className="flex items-center gap-3 pt-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-7 h-7 rounded border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors"
                            disabled={quantity <= 1}
                          >
                            <Minus className="w-3.5 h-3.5 text-on-surface" />
                          </button>
                          <span className="font-bold text-sm text-on-surface w-4 text-center">
                            {quantity}
                          </span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-7 h-7 rounded border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5 text-on-surface" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-surface-container p-4 rounded-xl border border-outline-variant/40 space-y-3">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-primary flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    How Collective Booking Works
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    By submitting this collective order, a formatted catalog request list is loaded into your WhatsApp messenger. Our customer desk will immediately reply with custom availability, dispatch timetables, and billing details for Pollachi region delivery!
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer Actions */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-outline-variant bg-surface-container-low space-y-4">
              <button
                onClick={handleSendWhatsApp}
                className="w-full bg-secondary text-white py-3.5 px-6 rounded-lg font-bold flex items-center justify-center gap-2.5 hover:bg-primary transition-all active:scale-98 shadow-sm"
              >
                <Send className="w-4.5 h-4.5" />
                <span>Submit Collective Enquiry on WhatsApp</span>
              </button>
              
              <button
                onClick={onClose}
                className="w-full border border-outline text-on-surface py-2.5 rounded-lg text-sm font-semibold hover:bg-surface-container transition-colors"
              >
                Continue Browsing Catalog
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
