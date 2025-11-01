"use client";

import { motion } from "framer-motion";

export default function IntroScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400"
    >
      <div className="relative">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            duration: 1,
            ease: [0.34, 1.56, 0.64, 1],
            delay: 0.2,
          }}
          className="relative"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 60px rgba(255,255,255,0.3)",
                "0 0 100px rgba(255,255,255,0.5)",
                "0 0 60px rgba(255,255,255,0.3)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-32 h-32 bg-white rounded-3xl flex items-center justify-center shadow-2xl"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-20 h-20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                d="M30 70 L30 40 C30 35 32 30 40 30 L60 30 C68 30 70 35 70 40 L70 70"
                stroke="url(#gradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <motion.circle
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                cx="35"
                cy="75"
                r="8"
                fill="url(#gradient)"
              />
              <motion.circle
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.3 }}
                cx="65"
                cy="75"
                r="8"
                fill="url(#gradient)"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9333ea" />
                  <stop offset="50%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-white text-5xl font-bold text-center mt-8"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          RideNow
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="text-white/90 text-lg text-center mt-2"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Your journey begins here
        </motion.p>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48 h-1 bg-white/30 rounded-full origin-center"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
          className="h-full bg-white rounded-full origin-left"
        />
      </motion.div>
    </motion.div>
  );
}
