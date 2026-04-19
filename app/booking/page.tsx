"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BookingPage() {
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
          Reserve Your Time
        </span>
        <h1 className="font-playfair text-4xl lg:text-5xl text-gray-900">
          Book an <span className="text-pink-400 italic">Appointment</span>
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed pt-2">
          Take the first step towards your relaxation and beauty journey. Fill out the form below to schedule your visit.
        </p>
      </motion.div>

      <div className="bg-white rounded-4xl shadow-2xl shadow-pink-100/60 overflow-hidden flex flex-col lg:flex-row">
        
        {/* Left Side - Form Section */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-3/5 p-8 lg:p-12"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  className="w-full px-4 py-3 rounded-xl border border-pink-100 bg-pink-50/30 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400 transition-all"
                  placeholder="Jane"
                />
              </div>
              
              {/* Last Name */}
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                <input 
                  type="text" 
                  id="lastName" 
                  className="w-full px-4 py-3 rounded-xl border border-pink-100 bg-pink-50/30 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400 transition-all"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-xl border border-pink-100 bg-pink-50/30 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400 transition-all"
                  placeholder="jane@example.com"
                />
              </div>
              
              {/* Phone */}
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full px-4 py-3 rounded-xl border border-pink-100 bg-pink-50/30 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400 transition-all"
                  placeholder="+94 7X XXX XXXX"
                />
              </div>
            </div>

            {/* Service Selection */}
            <div className="space-y-2">
              <label htmlFor="service" className="text-sm font-medium text-gray-700">Select Service</label>
              <select 
                id="service" 
                defaultValue="" /* <-- මෙතනට defaultValue එක දැම්මා */
                className="w-full px-4 py-3 rounded-xl border border-pink-100 bg-pink-50/30 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400 transition-all appearance-none"
              >
                {/* මෙතන තිබුණු 'selected' කෑල්ල අයින් කළා */}
                <option value="" disabled>Choose a treatment...</option> 
                <option value="facial">Signature Glow Facial</option>
                <option value="massage">Aromatherapy Massage</option>
                <option value="hair">Luxury Hair Spa</option>
                <option value="nails">Classic Manicure & Pedicure</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date */}
              <div className="space-y-2">
                <label htmlFor="date" className="text-sm font-medium text-gray-700">Preferred Date</label>
                <input 
                  type="date" 
                  id="date" 
                  className="w-full px-4 py-3 rounded-xl border border-pink-100 bg-pink-50/30 text-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400 transition-all"
                />
              </div>
              
              {/* Time */}
              <div className="space-y-2">
                <label htmlFor="time" className="text-sm font-medium text-gray-700">Preferred Time</label>
                <input 
                  type="time" 
                  id="time" 
                  className="w-full px-4 py-3 rounded-xl border border-pink-100 bg-pink-50/30 text-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400 transition-all"
                />
              </div>
            </div>

            {/* Special Notes */}
            <div className="space-y-2">
              <label htmlFor="notes" className="text-sm font-medium text-gray-700">Special Requests / Notes</label>
              <textarea 
                id="notes" 
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-pink-100 bg-pink-50/30 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400 transition-all resize-none"
                placeholder="Any allergies, specific therapists requested, or special occasions..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-medium py-4 rounded-xl transition-all shadow-lg shadow-pink-200 hover:shadow-xl hover:-translate-y-0.5 mt-4"
            >
              Confirm Appointment
            </button>

          </form>
        </motion.div>

        {/* Right Side - Image & Info Section */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full lg:w-2/5 relative bg-pink-50 hidden lg:block"
        >
          <Image 
            src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop" 
            alt="Relaxing Spa Environment" 
            fill 
            sizes="(max-width: 1024px) 100vw, 40vw" /* <-- මේ පේළිය අලුතෙන් එකතු කළා */
            className="object-cover opacity-90"
          />
          
          {/* Overlay Content */}
          <div className="absolute inset-0 bg-linear-to-t from-pink-900/80 via-pink-900/20 to-transparent flex flex-col justify-end p-12 text-white">
            <h3 className="font-playfair text-3xl mb-4">We await your arrival.</h3>
            <div className="space-y-2 text-sm text-pink-50">
              <p className="flex items-center gap-3">
                <span className="text-xl">📍</span> 123 Serenity Lane, Wellness District, Colombo
              </p>
              <p className="flex items-center gap-3">
                <span className="text-xl">📞</span> +94 77 123 4567
              </p>
              <p className="flex items-center gap-3">
                <span className="text-xl">✉️</span> hello@elegancesalon.com
              </p>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/20">
              <h4 className="font-semibold mb-2">Opening Hours</h4>
              <p className="text-sm text-pink-50">Monday - Saturday: 9:00 AM - 8:00 PM</p>
              <p className="text-sm text-pink-50">Sunday: 10:00 AM - 6:00 PM</p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}