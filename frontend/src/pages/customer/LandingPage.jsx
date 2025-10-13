// src/pages/Customer/LandingPage.jsx
import { motion } from "framer-motion";
import StartOrderingButton from "../../components/Customer/StartOrderingButton";
import QRGuide from "../../components/Customer/QRGuide";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white px-6 overflow-hidden">
      {/* Hotel Branding */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.img
          src="/images/hotel-logo.png"
          alt="Hotel Logo"
          className="w-20 h-20 mx-auto mb-4 rounded-full border border-gray-700 shadow-lg"
          initial={{ rotate: -10, opacity: 0, scale: 0.8 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />

        <motion.h1
          className="text-3xl font-bold tracking-wide"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Dreams Hotel
        </motion.h1>
        <motion.p
          className="text-gray-400 mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Taste Luxury. Live Comfort.
        </motion.p>
      </motion.div>

      {/* QR Guide Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <QRGuide />
      </motion.div>

      {/* Start Ordering Button */}
      <motion.div
        className="mt-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <StartOrderingButton />
      </motion.div>

      {/* Footer Info */}
      <motion.footer
        className="mt-16 text-gray-500 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <p>
          Powered by{" "}
          <span className="text-blue-400 font-medium">HotelQR Systems</span>
        </p>
      </motion.footer>
    </div>
  );
}
