/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Catalog } from './components/Catalog';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { BookingCart } from './components/BookingCart';
import { Footer } from './components/Footer';
import { PetOrProduct, BookingCartItem } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cart, setCart] = useState<BookingCartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  // Set of added item IDs for instant button feedback in Catalog
  const cartItemIds = useMemo(() => {
    return new Set(cart.map(item => item.item.id));
  }, [cart]);

  // Navigate to different page views
  const handleNavigate = (viewId: string) => {
    setCurrentView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Set category filter and jump to catalog page
  const handleSetCategory = (catId: string) => {
    setSelectedCategory(catId);
  };

  // Add pet or product to collective booking enquiry list
  const handleAddItemToCart = (item: PetOrProduct) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(cartItem => cartItem.item.id === item.id);
      if (existingIndex > -1) {
        // Increment quantity of existing item
        const updated = [...prevCart];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        // Add new item with quantity 1
        return [...prevCart, { item, quantity: 1 }];
      }
    });
    // Open cart drawer so user gets visual confirmation
    setCartOpen(true);
  };

  // Increase or decrease item counts
  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(cartItem => {
        if (cartItem.item.id === id) {
          const nextQty = cartItem.quantity + delta;
          return { ...cartItem, quantity: Math.max(1, nextQty) };
        }
        return cartItem;
      });
    });
  };

  // Remove single item from list
  const handleRemoveItem = (id: string) => {
    setCart(prevCart => prevCart.filter(cartItem => cartItem.item.id !== id));
  };

  // Clear booking list entirely
  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to empty your inquiry booking list?")) {
      setCart([]);
    }
  };

  return (
    <div className="min-h-screen bg-background-custom text-on-surface flex flex-col justify-between selection:bg-secondary-container/60">
      
      {/* Universal Sticky Top Header Bar */}
      <Header 
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((acc, curr) => acc + curr.quantity, 0)}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Main Dynamic View Layout Wrapper */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="transition-all duration-300">
          {currentView === 'home' && (
            <Home 
              onNavigate={handleNavigate} 
              onSetCategory={handleSetCategory} 
            />
          )}

          {currentView === 'catalog' && (
            <Catalog 
              onAddItemToCart={handleAddItemToCart}
              cartItemIds={cartItemIds}
            />
          )}

          {currentView === 'services' && (
            <Services />
          )}

          {currentView === 'contact' && (
            <Contact />
          )}
        </div>
      </main>

      {/* Persistent Floating Collective Booking Drawer */}
      <BookingCart 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Standard structured site Sitemap Footer */}
      <Footer 
        onNavigate={handleNavigate}
        onSetCategory={handleSetCategory}
      />

    </div>
  );
}
