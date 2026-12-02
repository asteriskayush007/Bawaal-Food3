import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { MenuItem } from '../data/menu';
import { BUSINESS_INFO } from '../data/business';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartContextValue {
  items: CartEntry[];
  totalCount: number;
  totalAmount: number;
  isDrawerOpen: boolean;
  showAddedToast: boolean;
  lastAddedName: string;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (item: MenuItem) => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  getWhatsAppOrderUrl: () => string;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'bawaal_food_cart_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showAddedToast, setShowAddedToast] = useState(false);
  const [lastAddedName, setLastAddedName] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!showAddedToast) return;
    const timer = window.setTimeout(() => setShowAddedToast(false), 1800);
    return () => window.clearTimeout(timer);
  }, [showAddedToast, lastAddedName, items]);

  const addItem = useCallback((item: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setLastAddedName(item.name);
    setShowAddedToast(true);
  }, []);

  const decrementItem = useCallback((id: string) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id ? { ...entry, quantity: entry.quantity - 1 } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((entry) => entry.item.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setIsDrawerOpen((v) => !v), []);

  const totalCount = items.reduce((acc, entry) => acc + entry.quantity, 0);
  const totalAmount = items.reduce((acc, entry) => acc + entry.item.price * entry.quantity, 0);

  const getWhatsAppOrderUrl = useCallback(() => {
    if (items.length === 0) {
      return BUSINESS_INFO.whatsappUrl;
    }
    const lines = items.map(
      (entry, index) =>
        `${index + 1}. ${entry.item.name} x${entry.quantity} — ₹${entry.item.price * entry.quantity}`
    );
    const message = [
      'Hello BAWAAL FOOD Kitchen! I would like to place an order:',
      '',
      ...lines,
      '',
      `Total: ₹${totalAmount}`,
      `Pickup / Delivery from: ${BUSINESS_INFO.shortAddress}`,
    ].join('\n');

    return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
  }, [items, totalAmount]);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        totalAmount,
        isDrawerOpen,
        showAddedToast,
        lastAddedName,
        openDrawer,
        closeDrawer,
        toggleDrawer,
        addItem,
        decrementItem,
        removeItem,
        clearCart,
        getWhatsAppOrderUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
};
