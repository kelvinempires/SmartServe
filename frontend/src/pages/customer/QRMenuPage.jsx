// src/pages/Customer/QRMenuPage.jsx
import { motion } from "framer-motion";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import CartDrawer from "../../components/Customer/CartDrawer";
import { useCart } from "../../context/CartContext";

// ----- Sample menu data -----
const sampleMenu = [
  {
    id: 1,
    name: "Pancakes & Syrup",
    ingredient: "flow, sugar, mapu Syrup",
    price: 2500,
    category: "Breakfast",
    image: "/videos/pancakess-prep.mp4",
    media: [
      "/images/pancakes.jpg",
      "/images/pancakes-side.jpg",
      "/videos/pancakes-prep.mp4",
    ],
  },
  {
    id: 2,
    name: "Scrambled Eggs & Toast",
    price: 2000,
    category: "Breakfast",
    image: "/images/eggs-toast.jpg",
  },
  {
    id: 3,
    name: "Omelette & Sausage",
    price: 2300,
    category: "Breakfast",
    image: "/images/omelette.jpg",
  },
  {
    id: 4,
    name: "French Toast",
    price: 2200,
    category: "Breakfast",
    image: "/images/french-toast.jpg",
  },
  {
    id: 5,
    name: "Tea & Biscuits",
    price: 1500,
    category: "Breakfast",
    image: "/images/tea.jpg",
  },
  {
    id: 6,
    name: "Chicken Wings",
    price: 3000,
    category: "Starters",
    image: "/images/chicken-wings.jpg",
    media: [
      "/images/chicken-wings.jpg",
      "/videos/wings-closeup.jpg",
      "/videos/wings-sizzle.mp4",
    ],
  },
  {
    id: 7,
    name: "Spring Rolls",
    price: 1800,
    category: "Starters",
    image: "/images/springrolls.jpg",
  },
  {
    id: 8,
    name: "Greek Salad",
    price: 2800,
    category: "Salads",
    image: "/images/greek-salad.jpg",
  },
  {
    id: 9,
    name: "Jollof Rice & Chicken",
    price: 3500,
    category: "Africana",
    image: "/images/jollof.jpg",
  },
  {
    id: 10,
    name: "Seafood Pasta",
    price: 4800,
    category: "Rice & Pasta",
    image: "/images/seafood-pasta.jpg",
  },
  {
    id: 11,
    name: "Chapman",
    price: 1200,
    category: "Cocktails",
    image: "/images/chapman.jpg",
  },
];

export default function QRMenuPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { cartItems, addToCart } = useCart();
  const [selectedMeal, setSelectedMeal] = useState(null);

  const categories = [...new Set(sampleMenu.map((item) => item.category))];

  const handleViewMore = (category) => setSelectedCategory(category);
  const mealsForCategory = (category) =>
    sampleMenu.filter((item) => item.category === category).slice(0, 5);
  const meals = sampleMenu.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-900 text-white px-4 sm:px-6 py-10 relative">
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold">Hotel Menu</h1>
        <p className="text-gray-400 mt-1">Scan, Browse & Order Instantly</p>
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

      {/* Category Overview */}
      {!selectedCategory && (
        <div className="space-y-10 ">
          {categories.map((category) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-800 p-5 rounded-2xl shadow-lg"
            >
              <h2 className="text-2xl font-semibold mb-3 border-b border-gray-700 pb-2">
                {category}
              </h2>

              {/* Scrollable Table */}
              <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
                <table className="min-w-[600px] sm:min-w-full w-full text-left text-sm">
                  <thead className="border-b border-gray-700 text-gray-400">
                    <tr>
                      <th className="py-2">Meal</th>
                      <th className="py-2">Price</th>
                      <th className="py-2 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mealsForCategory(category).map((meal) => (
                      <tr key={meal.id} className="border-b border-gray-700/50">
                        <td
                          className="py-2 flex items-center gap-3 cursor-pointer"
                          onClick={() => setSelectedMeal(meal)}
                        >
                          {meal.image.endsWith(".mp4") ? (
                            <video
                              src={meal.image}
                              className="w-10 h-10 object-cover rounded-md"
                              muted
                              loop
                            />
                          ) : (
                            <img
                              src={meal.image}
                              alt={meal.name}
                              className="w-10 h-10 object-cover rounded-md"
                            />
                          )}
                          <div>
                            {meal.name}
                            <p className="text-xs text-gray-400">{meal.ingredient}</p>
                          </div>
                        </td>

                        <td className="py-2 text-blue-400 font-medium">
                          ₦{meal.price.toLocaleString()}
                        </td>
                        <td className="py-2 text-center">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => addToCart(meal)}
                            className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            Add
                          </motion.button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* View More Button */}
              <div className="text-right mt-3">
                <button
                  onClick={() => handleViewMore(category)}
                  className="text-blue-400 hover:text-blue-300 text-sm"
                >
                  View more meals →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full Category View */}
      {selectedCategory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4"
        >
          <button
            onClick={() => setSelectedCategory(null)}
            className="text-sm text-gray-400 mb-4 hover:text-gray-200"
          >
            ← Back to all categories
          </button>
          <h2 className="text-2xl font-semibold mb-4">{selectedCategory}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {meals.map((item) => (
              <motion.div
                key={item.id}
                className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-blue-600/30 transition-shadow duration-300"
              >
                <div
                  className="cursor-pointer"
                  onClick={() => setSelectedMeal(item)}
                >
                  {item.image.endsWith(".mp4") ? (
                    <video
                      src={item.image}
                      className="h-40 w-full object-cover"
                      muted
                      loop
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-40 w-full object-cover"
                    />
                  )}
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-blue-400 font-semibold">
                      ₦{item.price.toLocaleString()}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addToCart(item)}
                      className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      Add
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      {/* Modal for Meal Detail */}
      {selectedMeal && (
        <MealDetailModal
          meal={selectedMeal}
          onClose={() => setSelectedMeal(null)}
          addToCart={addToCart}
        />
      )}
    </div>
  );
}

// --------- Meal Detail Modal (Outside main component) ---------
function MealDetailModal({ meal, onClose, addToCart }) {
  const [mainMedia, setMainMedia] = useState(meal.media?.[0] || meal.image);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100]"
    >
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-gray-900 rounded-2xl p-6 w-full max-w-2xl relative shadow-xl"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
        >
          ✕
        </button>

        {/* Main Media */}
        <div className="rounded-xl overflow-hidden mb-4">
          {mainMedia.endsWith(".mp4") ? (
            <video
              src={mainMedia}
              controls
              autoPlay
              loop
              className="w-full h-64 object-cover"
            />
          ) : (
            <img
              src={mainMedia}
              alt={meal.name}
              className="w-full h-64 object-cover"
            />
          )}
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {(meal.media || [meal.image]).map((m, i) => (
            <div
              key={i}
              onClick={() => setMainMedia(m)}
              className={`w-20 h-20 rounded-md overflow-hidden border-2 cursor-pointer ${
                mainMedia === m ? "border-blue-500" : "border-gray-700"
              }`}
            >
              {m.endsWith(".mp4") ? (
                <video
                  src={m}
                  className="w-full h-full object-cover"
                  muted
                  loop
                />
              ) : (
                <img src={m} className="w-full h-full object-cover" />
              )}
            </div>
          ))}
        </div>

        {/* Details */}
        <h2 className="text-xl font-semibold mb-2">{meal.name}</h2>
        <p className="text-blue-400 font-semibold text-lg mb-3">
          ₦{meal.price.toLocaleString()}
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => addToCart(meal)}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full font-medium"
        >
          Add to Cart..
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
