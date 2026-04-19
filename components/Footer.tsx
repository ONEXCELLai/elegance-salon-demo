"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-pink-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <h2 className="font-playfair text-3xl font-semibold text-pink-600">Elegance.</h2>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
            Your daily retreat for beauty, wellness, and self-care. We bring out the elegance in you.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800 tracking-wide text-sm uppercase">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="text-gray-500 hover:text-pink-500 text-sm transition-colors">Home</Link></li>
            <li><Link href="/services" className="text-gray-500 hover:text-pink-500 text-sm transition-colors">Our Services</Link></li>
            <li><Link href="/booking" className="text-gray-500 hover:text-pink-500 text-sm transition-colors">Book an Appointment</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800 tracking-wide text-sm uppercase">Visit Us</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            123 Serenity Lane, Wellness District<br />
            Colombo, Sri Lanka
          </p>
          <p className="text-pink-500 font-medium text-sm mt-2">
            hello@elegancesalon.com <br/>
            +94 77 123 4567
          </p>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-xs tracking-wide">
          &copy; {new Date().getFullYear()} Elegance Beauty Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}