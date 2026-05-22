import React from 'react';
import { Navbar2 } from '../home/components/Navbar2';
import { Footer8 } from '../home/components/Footer8';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-900 text-white font-sans selection:bg-orange-500 selection:text-white">
      <Navbar2 />
      <main className="flex-grow flex items-center justify-center relative overflow-hidden px-6">
        
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl w-full text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-[12rem] leading-none font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-neutral-200 to-neutral-600 drop-shadow-sm">
              404
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
              Oops! You've stepped out of bounds.
            </h2>
            <p className="text-neutral-400 text-lg md:text-xl max-w-xl mx-auto">
              We can't seem to find the page you're looking for. The link might be broken, or the page may have been removed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pt-8"
          >
            <Link 
              to="/" 
              className="inline-flex items-center justify-center h-14 px-8 text-base font-medium transition-all duration-300 rounded-full bg-white text-neutral-950 hover:bg-neutral-200 hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-900 focus:ring-offset-neutral-900"
            >
              Return Home
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer8 />
    </div>
  );
}
