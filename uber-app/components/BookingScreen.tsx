"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface BookingScreenProps {
  onBack: () => void;
}

export default function BookingScreen({ onBack }: BookingScreenProps) {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [selectedCar, setSelectedCar] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const cars = [
    {
      id: "economy",
      name: "اقتصادي",
      emoji: "🚗",
      time: "3 دقائق",
      price: "15 ريال",
      gradient: "from-blue-400 to-cyan-400",
    },
    {
      id: "comfort",
      name: "مريح",
      emoji: "🚙",
      time: "5 دقائق",
      price: "25 ريال",
      gradient: "from-purple-400 to-pink-400",
    },
    {
      id: "premium",
      name: "فاخر",
      emoji: "🚘",
      time: "7 دقائق",
      price: "45 ريال",
      gradient: "from-orange-400 to-red-400",
    },
  ];

  const handleBooking = () => {
    if (pickup && destination && selectedCar) {
      setShowConfirmation(true);
      setTimeout(() => {
        setShowConfirmation(false);
      }, 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="min-h-screen bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>

      <div className="relative z-10 container mx-auto px-6 py-6 max-w-md">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="mb-6 backdrop-blur-xl bg-white/25 hover:bg-white/35 rounded-2xl px-6 py-3 shadow-xl border border-white/40 transition-all duration-300"
        >
          <span
            className="text-white text-lg font-bold"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            ← رجوع
          </span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="backdrop-blur-xl bg-white/20 rounded-3xl p-6 shadow-2xl border border-white/30 mb-6"
        >
          <h2
            className="text-white text-3xl font-bold mb-6 text-right"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            احجز رحلتك 🚗
          </h2>

          <div className="space-y-4">
            <motion.div
              whileFocus={{ scale: 1.02 }}
              className="relative"
            >
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">
                📍
              </div>
              <input
                type="text"
                placeholder="موقع الانطلاق"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full backdrop-blur-xl bg-white/30 border-2 border-white/40 rounded-2xl px-14 py-4 text-white placeholder-white/70 text-right focus:outline-none focus:border-white/60 transition-all duration-300"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
            </motion.div>

            <motion.div
              whileFocus={{ scale: 1.02 }}
              className="relative"
            >
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">
                🎯
              </div>
              <input
                type="text"
                placeholder="الوجهة"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full backdrop-blur-xl bg-white/30 border-2 border-white/40 rounded-2xl px-14 py-4 text-white placeholder-white/70 text-right focus:outline-none focus:border-white/60 transition-all duration-300"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="backdrop-blur-xl bg-white/20 rounded-3xl p-6 shadow-2xl border border-white/30 mb-6"
        >
          <h3
            className="text-white text-xl font-bold mb-4 text-right"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            اختر نوع السيارة
          </h3>

          <div className="space-y-3">
            {cars.map((car, index) => (
              <motion.button
                key={car.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.03, x: -5 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCar(car.id)}
                className={`w-full backdrop-blur-xl rounded-2xl p-4 shadow-xl border-2 transition-all duration-300 ${
                  selectedCar === car.id
                    ? "bg-white/40 border-white/80 scale-105"
                    : "bg-white/20 border-white/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={
                        selectedCar === car.id
                          ? { rotate: [0, -10, 10, -10, 0] }
                          : {}
                      }
                      transition={{ duration: 0.5 }}
                      className={`w-16 h-16 bg-gradient-to-br ${car.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                    >
                      <span className="text-3xl">{car.emoji}</span>
                    </motion.div>
                    <div className="text-right">
                      <p
                        className="text-white/70 text-sm"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {car.time}
                      </p>
                      <p
                        className="text-white text-lg font-bold"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {car.price}
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-white text-xl font-bold"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {car.name}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="backdrop-blur-xl bg-white/15 rounded-2xl p-5 shadow-lg border border-white/20 mb-6"
        >
          <div className="flex items-center justify-between text-right">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-3xl"
            >
              🗺️
            </motion.div>
            <p
              className="text-white text-sm"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              المسافة المقدرة: <span className="font-bold">8.5 كم</span>
            </p>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleBooking}
          disabled={!pickup || !destination || !selectedCar}
          className={`w-full rounded-2xl py-5 shadow-2xl font-bold text-xl transition-all duration-300 ${
            pickup && destination && selectedCar
              ? "bg-white text-purple-600 hover:shadow-white/50"
              : "bg-white/30 text-white/50 cursor-not-allowed"
          }`}
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          تأكيد الحجز
        </motion.button>
      </div>

      {showConfirmation && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          className="fixed inset-0 flex items-center justify-center z-50 px-6"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 60px rgba(255,255,255,0.3)",
                "0 0 100px rgba(255,255,255,0.6)",
                "0 0 60px rgba(255,255,255,0.3)",
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="backdrop-blur-2xl bg-white/30 rounded-3xl p-8 shadow-2xl border-2 border-white/50 text-center max-w-sm"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-7xl mb-4"
            >
              ✅
            </motion.div>
            <h3
              className="text-white text-2xl font-bold mb-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              تم الحجز بنجاح!
            </h3>
            <p
              className="text-white/90 text-lg"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              السائق في الطريق إليك
            </p>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
