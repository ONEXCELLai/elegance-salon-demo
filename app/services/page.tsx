"use client";

import { motion, Variants } from "framer-motion"; // <-- මෙතන Variants import කරලා තියෙනවා
import Image from "next/image";
import Link from "next/link";

// සේවාවන් වල දත්ත
const services = [
  {
    id: 1,
    title: "Signature Glow Facial",
    description: "Deep cleansing, exfoliation, and hydration to bring out your natural, radiant glow.",
    price: "Rs. 4,500",
    time: "60 Min",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Aromatherapy Massage",
    description: "Melt away stress with our soothing full-body massage using essential oils.",
    price: "Rs. 6,000",
    time: "90 Min",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Luxury Hair Spa",
    description: "Revitalize your hair with our deep conditioning and scalp massage treatment.",
    price: "Rs. 3,500",
    time: "45 Min",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Classic Manicure & Pedicure",
    description: "Complete nail care, cuticle treatment, and polish for elegant hands and feet.",
    price: "Rs. 2,800",
    time: "60 Min",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop",
  },
];

// Animation Variants - මෙතන Variants type එක දීලා තියෙනවා
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
      
      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16 space-y-4"
      >
        <span className="text-pink-500 font-medium tracking-widest text-sm uppercase">
          Our Treatments
        </span>
        <h1 className="font-playfair text-4xl lg:text-5xl text-gray-900">
          Indulge in <span className="text-pink-400 italic">Elegance</span>
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed pt-2">
          Choose from our carefully curated selection of beauty and wellness treatments designed to rejuvenate your body and mind.
        </p>
      </motion.div>

      {/* Services Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {services.map((service) => (
          <motion.div 
            key={service.id}
            variants={cardVariants}
            className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-pink-100/50 hover:shadow-2xl hover:shadow-pink-200/50 transition-all duration-300 hover:-translate-y-2 group flex flex-col"
          >
            {/* Image Section */}
            <div className="relative w-full h-56 overflow-hidden">
              <Image 
                src={service.image} 
                alt={service.title} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800 shadow-sm">
                {service.time}
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col grow">
              <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 grow">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-pink-50">
                <span className="text-pink-600 font-semibold text-lg">
                  {service.price}
                </span>
                <Link 
                  href="/booking" 
                  className="text-sm font-medium text-gray-700 hover:text-pink-500 transition-colors flex items-center gap-1"
                >
                  Book 
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </div>
  );
}