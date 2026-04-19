"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 space-y-32">
      
      {/* 1. Our Story Section */}
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="w-full lg:w-1/2 space-y-6"
        >
          <span className="text-pink-500 font-medium tracking-widest text-sm uppercase">
            Our Story
          </span>
          <h1 className="font-playfair text-4xl lg:text-5xl text-gray-900 leading-tight">
            Redefining Beauty & <br />
            <span className="text-pink-400 italic">Wellness</span> Since 2018
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Elegance was born out of a simple desire: to create a safe, luxurious, and calming sanctuary for women to escape the rush of daily life. We believe that true beauty comes from within, and our treatments are designed to enhance your natural radiance while deeply relaxing your mind.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our team of expert therapists and stylists are passionate about providing personalized care, ensuring that every visit leaves you feeling refreshed, confident, and beautifully pampered.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 relative"
        >
          <div className="relative w-full aspect-square max-w-md mx-auto bg-white rounded-[2.5rem] p-4 shadow-2xl shadow-pink-100/60 rotate-3 hover:rotate-0 transition-transform duration-700">
            <div className="w-full h-full rounded-4xl overflow-hidden relative">
              <Image 
  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop" 
  alt="Relaxing Spa Interior" 
  fill 
  className="object-cover"
/>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. Why Choose Us (Our Values) */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="space-y-16"
      >
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="font-playfair text-3xl lg:text-4xl text-gray-900">
            The Elegance <span className="text-pink-400 italic">Difference</span>
          </h2>
          <p className="text-gray-600 text-lg">
            We hold ourselves to the highest standards to ensure you receive nothing but the best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Value Card 1 */}
          <motion.div variants={fadeInUp} className="bg-white p-10 rounded-3xl shadow-xl shadow-pink-100/40 text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-pink-500 text-3xl">
              🌿
            </div>
            <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-3">Premium Products</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              We use only the finest, cruelty-free, and organic products that are gentle on your skin and the environment.
            </p>
          </motion.div>

          {/* Value Card 2 */}
          <motion.div variants={fadeInUp} className="bg-white p-10 rounded-3xl shadow-xl shadow-pink-100/40 text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-pink-500 text-3xl">
              ✨
            </div>
            <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-3">Expert Therapists</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Our team consists of highly trained and certified professionals dedicated to delivering exceptional care.
            </p>
          </motion.div>

          {/* Value Card 3 */}
          <motion.div variants={fadeInUp} className="bg-white p-10 rounded-3xl shadow-xl shadow-pink-100/40 text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-pink-500 text-3xl">
              🌸
            </div>
            <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-3">Serene Atmosphere</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Step into a calming environment designed to soothe your senses and melt your stress away.
            </p>
          </motion.div>
        </div>
      </motion.div>

    </div>
  );
}