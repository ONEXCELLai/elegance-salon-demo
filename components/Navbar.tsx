"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  // Mobile menu එක open ද close ද කියලා බලාගන්න state එක
  const [isOpen, setIsOpen] = useState(false);

  // Link එකක් click කරාම menu එක close වෙන්න හදපු function එක
  const closeMenu = () => setIsOpen(false);

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="font-playfair text-3xl font-semibold tracking-wide text-pink-600">
          Elegance.
        </Link>

        {/* Desktop Links (පරිගණකයෙන් බලද්දී පමණක් පෙනේ) */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link href="/" className={`text-sm tracking-wide transition-colors ${pathname === '/' ? 'text-pink-600 font-medium' : 'text-gray-600 hover:text-pink-500'}`}>Home</Link>
          <Link href="/about" className={`text-sm tracking-wide transition-colors ${pathname === '/about' ? 'text-pink-600 font-medium' : 'text-gray-600 hover:text-pink-500'}`}>About</Link>
          <Link href="/services" className={`text-sm tracking-wide transition-colors ${pathname === '/services' ? 'text-pink-600 font-medium' : 'text-gray-600 hover:text-pink-500'}`}>Services</Link>
          <Link href="/booking" className={`text-sm tracking-wide transition-colors ${pathname === '/booking' ? 'text-pink-600 font-medium' : 'text-gray-600 hover:text-pink-500'}`}>Book Appointment</Link>
          
          <Link href="/booking" className="bg-pink-500 hover:bg-pink-600 text-white px-7 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-pink-200 hover:shadow-pink-300 hover:-translate-y-0.5">
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button (Hamburger Icon) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-600 hover:text-pink-500 focus:outline-none transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              // X icon එක (Menu එක open වෙලා තියෙද්දී)
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              // Hamburger icon එක (Menu එක close වෙලා තියෙද්දී)
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown (Animated) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white border-t border-pink-50 overflow-hidden shadow-lg"
          >
            <div className="px-6 py-6 flex flex-col space-y-5">
              <Link onClick={closeMenu} href="/" className={`text-base tracking-wide ${pathname === '/' ? 'text-pink-600 font-medium' : 'text-gray-600'}`}>Home</Link>
              <Link onClick={closeMenu} href="/about" className={`text-base tracking-wide ${pathname === '/about' ? 'text-pink-600 font-medium' : 'text-gray-600'}`}>About</Link>
              <Link onClick={closeMenu} href="/services" className={`text-base tracking-wide ${pathname === '/services' ? 'text-pink-600 font-medium' : 'text-gray-600'}`}>Services</Link>
              <Link onClick={closeMenu} href="/booking" className={`text-base tracking-wide ${pathname === '/booking' ? 'text-pink-600 font-medium' : 'text-gray-600'}`}>Book Appointment</Link>
              
              <div className="pt-4 border-t border-pink-50">
                <Link onClick={closeMenu} href="/booking" className="inline-block bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full text-sm font-medium text-center w-full shadow-lg shadow-pink-200 transition-all">
                  Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}