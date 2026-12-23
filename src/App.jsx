import React from 'react';
import './index.css';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import SpecialOrdersShowcase from './components/SpecialOrdersShowcase';
import OrderSection from './components/OrderSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <SpecialOrdersShowcase />
        <OrderSection />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
