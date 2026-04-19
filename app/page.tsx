"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image"; // Next.js Image component එක import කළා

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-16 overflow-hidden">
      
      {/* Left Content Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full lg:w-1/2 space-y-8"
      >
        <span className="text-pink-500 font-medium tracking-widest text-sm uppercase">
          Welcome to Elegance
        </span>
        
        <h1 className="font-playfair text-5xl lg:text-7xl text-gray-900 leading-tight">
          Discover Your <br />
          <span className="text-pink-400 italic">Inner Radiance</span>
        </h1>
        
        <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
          Experience a sanctuary of beauty and tranquility. Our expert stylists and therapists are dedicated to making you feel refreshed, confident, and perfectly you.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 pt-4">
          <Link 
            href="/booking" 
            className="bg-pink-500 hover:bg-pink-600 text-white text-center px-8 py-4 rounded-full text-lg font-medium transition-all shadow-xl shadow-pink-200 hover:-translate-y-1"
          >
            Book Your Session
          </Link>
          <Link 
            href="/services" 
            className="bg-white text-gray-800 text-center px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg shadow-gray-100 hover:shadow-xl hover:-translate-y-1"
          >
            Explore Services
          </Link>
        </div>
      </motion.div>

      {/* Right Image Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        className="w-full lg:w-1/2"
      >
        <div className="relative w-full aspect-4/5 max-w-md mx-auto lg:ml-auto bg-white rounded-3xl p-3 shadow-2xl shadow-pink-100/50 rotate-2 hover:rotate-0 transition-transform duration-500">
          
          <div className="w-full h-full bg-pink-50 rounded-2xl overflow-hidden relative border border-pink-100">
            {/* Real Spa Image එක */}
            <Image 
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1000&auto=format&fit=crop" 
              alt="Relaxing Spa Treatment" 
              fill 
              className="object-cover hover:scale-105 transition-transform duration-700"
              priority
            />
          </div>
          
          {/* Decorative floating element */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute -left-8 top-1/4 bg-white p-4 rounded-2xl shadow-xl shadow-pink-100/50 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 text-xl">✨</div>
            <div>
              <p className="text-sm font-bold text-gray-800">Top Rated</p>
              <p className="text-xs text-gray-500">Beauty Clinic</p>
            </div>
          </motion.div>

        </div>
      </motion.div>

    </div>
  );
}