import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShelfCatalog } from './components/ShelfCatalog';
import { BottomCounterFooter } from './components/BottomCounterFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CartDrawerModal } from './components/CartDrawerModal';

export function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (entry) => {
    setCart((prev) => {
      const existing = prev.find((it) => it.key === entry.key);
      if (existing) {
        return prev.map((it) =>
          it.key === entry.key ? { ...it, quantity: it.quantity + entry.quantity } : it
        );
      }
      return [...prev, entry];
    });
  };

  const handleUpdateQty = (key, qty) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((it) => it.key !== key) : prev.map((it) => (it.key === key ? { ...it, quantity: qty } : it))
    );
  };

  const handleRemoveItem = (key) => {
    setCart((prev) => prev.filter((it) => it.key !== key));
  };

  const totalCount = cart.reduce((acc, it) => acc + it.quantity, 0);
  const subtotal = cart.reduce((acc, it) => acc + it.unitPrice * it.quantity, 0);

  return (
    <div className="min-h-screen bg-[#ECE4D7] text-[#2B1810] overflow-x-clip">
      <Navbar cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <HeroSection />
        <ShelfCatalog
          cartCount={totalCount}
          onAddToCart={handleAddToCart}
          onOpenCart={() => setCartOpen(true)}
        />
      </main>

      <BottomCounterFooter />

      <FloatingWhatsApp
        cartCount={totalCount}
        subtotal={subtotal}
        onOpenCart={() => setCartOpen(true)}
      />

      <CartDrawerModal
        isOpen={cartOpen}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onAddQuickItem={handleAddToCart}
        onClose={() => setCartOpen(false)}
      />
    </div>
  );
}

export default App;
