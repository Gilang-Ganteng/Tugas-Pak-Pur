import { useState, useEffect } from 'react';
import { CartItem, InventoryItem } from '../types';

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('lab_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('lab_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: InventoryItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        if (existing.requestedQty < item.stock) {
          return prev.map(i => i.id === item.id ? { ...i, requestedQty: i.requestedQty + 1 } : i);
        }
        return prev;
      }
      return [...prev, { ...item, requestedQty: 1, durationDays: 3 }];
    });
  };

  const updateQty = (id: string, qty: number, max: number) => {
    if (qty < 1) return;
    if (qty > max) {
      alert(`Jumlah melebihi stok yang tersedia (${max})`);
      return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, requestedQty: qty } : i));
  };

  const updateDuration = (id: string, days: number) => {
    if (days < 1) return;
    setCart(prev => prev.map(i => i.id === id ? { ...i, durationDays: days } : i));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCart([]);

  return { cart, addToCart, updateQty, updateDuration, removeFromCart, clearCart };
}
