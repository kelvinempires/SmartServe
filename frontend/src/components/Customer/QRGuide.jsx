// src/components/Customer/QRGuide.jsx
import { motion } from "framer-motion";
import { QrCode, Utensils, ShoppingCart } from "lucide-react";

export default function QRGuide() {
  const steps = [
    {
      icon: QrCode,
      title: "Scan the QR Code",
      text: "Point your camera at the QR code on your table.",
    },
    {
      icon: Utensils,
      title: "Browse the Menu",
      text: "Explore our delicious meals and beverages.",
    },
    {
      icon: ShoppingCart,
      title: "Place Your Order",
      text: "Select items and order directly from your table.",
    },
  ];

  return (
    <div className="grid sm:grid-cols-3 gap-8 mt-8">
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <motion.div
            key={i}
            className="flex flex-col items-center text-center p-4 bg-gray-800/60 rounded-2xl shadow-lg border border-gray-700"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.3, duration: 0.6 }}
          >
            <Icon className="w-10 h-10 text-blue-400 mb-3" />
            <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
            <p className="text-gray-400 text-sm">{step.text}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
