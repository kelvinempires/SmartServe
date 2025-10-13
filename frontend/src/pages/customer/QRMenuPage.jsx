// src/pages/Customer/MenuPage.jsx
import { motion } from "framer-motion";
import { useState } from "react";
import { Search, ShoppingCart } from "lucide-react";
import CartDrawer from "../../components/Customer/CartDrawer";
import { useCart } from "../../context/CartContext"; // ✅ import context

const sampleMenu = [
  {
    id: 1,
    name: "Jollof Rice & Chicken",
    price: 3500,
    category: "Main Course",
    image: "/images/jollof.jpg",
  },
  {
    id: 2,
    name: "Pepper Soup",
    price: 2500,
    category: "Soup",
    image: "/images/pepper-soup.jpg",
  },
  {
    id: 3,
    name: "Fruit Salad",
    price: 1800,
    category: "Dessert",
    image: "/images/fruit-salad.jpg",
  },
  {
    id: 4,
    name: "Chapman",
    price: 1200,
    category: "Drinks",
    image: "/images/chapman.jpg",
  },
];

export default function QRMenuPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // ✅ get cart logic from context
  const { cartItems, addToCart } = useCart();

  const filteredMenu = sampleMenu.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10 relative">
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-3xl font-bold">Hotel Menu</h1>
        <p className="text-gray-400 mt-1">
          Select your meal and place your order
        </p>
      </motion.div>

      {/* Cart Icon */}
      <button
        onClick={() => setIsDrawerOpen(true)}
        className="fixed top-6 right-6 bg-blue-600 hover:bg-blue-700 p-3 rounded-full shadow-lg z-50 flex items-center justify-center"
      >
        <ShoppingCart size={22} />
        {cartItems.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full px-1.5 py-0.5">
            {cartItems.length}
          </span>
        )}
      </button>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-10 relative">
        <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search for a meal..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-800 pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Menu Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
      >
        {filteredMenu.length > 0 ? (
          filteredMenu.map((item) => (
            <motion.div
              key={item.id}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-blue-600/30 transition-shadow duration-300"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-gray-400">{item.category}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-blue-400 font-semibold">
                    ₦{item.price.toLocaleString()}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                    onClick={() => addToCart(item)} // ✅ from context
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No meals found 😔
          </p>
        )}
      </motion.div>

      {/* ✅ Cart Drawer connected to context */}
      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
