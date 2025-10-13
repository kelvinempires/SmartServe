import React from "react";
import { motion } from "framer-motion";

const CheckoutPage = () => {
  const handleConfirmOrder = (e) => {
    e.preventDefault();
    alert("Order placed successfully! ✅");
    // later you can redirect or send order data to your backend
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gray-50 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-center">Checkout</h2>

        <form onSubmit={handleConfirmOrder} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Full Name</label>
            <input
              type="text"
              required
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-200"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              required
              className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-200"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Payment Method</label>
            <select className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-200">
              <option>Paystack</option>
              <option>Stripe</option>
              <option>Cash on Delivery</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Confirm Order
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default CheckoutPage;
