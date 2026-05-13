/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import LoanCart from './components/LoanCart';
import Locations from './components/Locations';
import { useCart } from './hooks/useCart';
import { INITIAL_INVENTORY } from './constants';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const { cart, addToCart, updateQty, updateDuration, removeFromCart, clearCart } = useCart();

  const handleDirectBorrow = (item: any) => {
    addToCart(item);
    setActiveTab('cart');
  };

  const handleConfirmLoan = (formData: any) => {
    console.log('Loan Confirmed:', { formData, items: cart });
    
    // Virtual simulation: reduce stock
    setInventory(prev => prev.map(invItem => {
      const cartItem = cart.find(c => c.id === invItem.id);
      if (cartItem) {
        return { ...invItem, stock: Math.max(0, invItem.stock - cartItem.requestedQty) };
      }
      return invItem;
    }));
    
    // Clear cart after success (the cart component handles success UI)
    setTimeout(() => {
      localStorage.removeItem('lab_cart');
    }, 100);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard inventory={inventory} />;
      case 'inventory':
        return (
          <Inventory 
            items={inventory} 
            addToCart={addToCart} 
            directBorrow={handleDirectBorrow}
          />
        );
      case 'locations':
        return <Locations />;
      case 'cart':
        return (
          <LoanCart 
            cart={cart} 
            updateQty={updateQty} 
            updateDuration={updateDuration}
            removeFromCart={removeFromCart}
            onConfirm={handleConfirmLoan}
          />
        );
      default:
        return <Dashboard inventory={inventory} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={cart.length} 
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-400 text-sm">
            © 2026 LabInventory Pro. All rights reserved. Professional Lab Solutions.
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
