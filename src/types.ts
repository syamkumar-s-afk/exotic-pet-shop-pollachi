/**
 * Types and Interfaces for Exotic Pets World Pollachi
 */

export interface PetOrProduct {
  id: string;
  name: string;
  type: 'pet' | 'product';
  category: string; // 'birds' | 'puppies' | 'aquarium' | 'petfood' | 'accessories' | 'smallpets' | 'reptiles' | 'medicines'
  categoryLabel: string;
  description: string;
  image: string;
  price?: string; // Optional price to maintain catalog vibe
  specs?: { label: string; value: string }[];
  accentColor?: string;
  isAvailable: boolean;
  features: string[];
}

export interface ServiceDetail {
  id: string;
  name: string;
  icon: string; // material icon name or general descriptor
  description: string;
  longDescription: string;
  benefits: string[];
  duration: string;
  estimatedPrice: string;
}

export interface BookingCartItem {
  item: PetOrProduct;
  quantity: number;
}

export interface ContactInfo {
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  hours: string;
  embedMapUrl: string;
}
