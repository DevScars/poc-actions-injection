"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";
import BookingScreen from "./BookingScreen";

export default function HomeScreen() {
  const [showBooking, setShowBooking] = useState(false);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  if (showBooking) {
    return <BookingScreen onBack={() => setShowBooking(false)} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 py-8 max-w-md"
      >
        <motion.div variants={itemVariants} className="mb-12">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="backdrop-blur-xl bg-white/20 rounded-3xl p-6 shadow-2xl border border-white/30"
          >
            <h1
              className="text-white text-4xl font-bold mb-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              مرحباً بك! 👋
            </h1>
            <p
              className="text-white/90 text-lg"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              إلى أين تريد الذهاب اليوم؟
            </p>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowBooking(true)}
            className="w-full backdrop-blur-xl bg-white/25 hover:bg-white/35 rounded-2xl p-6 shadow-xl border border-white/40 transition-all duration-300 text-right"
          >
            <div className="flex items-center justify-between">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span className="text-3xl">🚗</span>
              </motion.div>
              <div className="flex-1 mr-4">
                <h3
                  className="text-white text-xl font-bold mb-1"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  احجز رحلة
                </h3>
                <p
                  className="text-white/80 text-sm"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  اختر وجهتك واحجز سيارتك الآن
                </p>
              </div>
            </div>
          </motion.button>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -2 }}
            className="w-full backdrop-blur-xl bg-white/20 rounded-2xl p-6 shadow-xl border border-white/30 text-right"
          >
            <div className="flex items-center justify-between">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span className="text-3xl">📦</span>
              </motion.div>
              <div className="flex-1 mr-4">
                <h3
                  className="text-white text-xl font-bold mb-1"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  توصيل الطلبات
                </h3>
                <p
                  className="text-white/80 text-sm"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  أرسل واستلم طرودك بسرعة
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -2 }}
            className="w-full backdrop-blur-xl bg-white/20 rounded-2xl p-6 shadow-xl border border-white/30 text-right"
          >
            <div className="flex items-center justify-between">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span className="text-3xl">🍔</span>
              </motion.div>
              <div className="flex-1 mr-4">
                <h3
                  className="text-white text-xl font-bold mb-1"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  طلب الطعام
                </h3>
                <p
                  className="text-white/80 text-sm"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  اطلب من مطاعمك المفضلة
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-3">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="backdrop-blur-xl bg-white/15 rounded-2xl p-5 shadow-lg border border-white/20"
          >
            <div className="flex items-center justify-between text-right">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-green-400 rounded-full shadow-lg shadow-green-400/50"
                />
                <span
                  className="text-white/90 text-sm font-medium"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  متصل
                </span>
              </div>
              <p
                className="text-white text-sm"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                <span className="font-bold">250+</span> سائق متاح الآن
              </p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent"
      />
    </motion.div>
  );
}
