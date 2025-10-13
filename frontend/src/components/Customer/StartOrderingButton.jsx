// src/components/Customer/StartOrderingButton.jsx
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function StartOrderingButton() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/menu");
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg transition-all duration-200"
    >
      <span className="font-semibold tracking-wide">Start Ordering</span>
      <ArrowRight className="w-5 h-5" />
    </motion.button>
  );
}
