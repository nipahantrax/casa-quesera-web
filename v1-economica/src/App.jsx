import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShelfCatalog } from './components/ShelfCatalog';
import { BottomCounterFooter } from './components/BottomCounterFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  return (
    <div className="min-h-screen bg-[#ECE4D7] text-[#2B1810] overflow-x-clip">
      <Navbar />

      <main>
        <HeroSection />
        <ShelfCatalog />
      </main>

      <BottomCounterFooter />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
