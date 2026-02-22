import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { Search, Mic, ShoppingCart } from "lucide-react";

export default function Billing() {
  const medicines = [
    { name: "Paracetamol 500mg", salt: "Paracetamol", price: "$5.99", stock: 150 },
    { name: "Ibuprofen 400mg", salt: "Ibuprofen", price: "$7.25", stock: 80 },
    { name: "Amoxicillin 250mg", salt: "Amoxicillin", price: "$12.50", stock: 45, rx: true },
    { name: "Cetirizine 10mg", salt: "Cetirizine", price: "$4.50", stock: 200 },
    { name: "Omeprazole 20mg", salt: "Omeprazole", price: "$8.99", stock: 60 },
    { name: "Metformin 500mg", salt: "Metformin", price: "$6.50", stock: 90, rx: true },
    { name: "Aspirin 75mg", salt: "Aspirin", price: "$3.99", stock: 120 },
    { name: "Acetaminophen 500mg", salt: "Paracetamol", price: "$6.50", stock: 100 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-8 grid grid-cols-3 gap-8">

        {/* LEFT SECTION */}
        <div className="col-span-2 space-y-6">

          {/* Search Bar */}
          <div className="flex items-center bg-white rounded-2xl shadow px-5 py-4">
            <Search size={18} className="text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search medicine by name, salt, or scan barcode..."
              className="flex-1 outline-none text-sm"
            />
            <Mic size={18} className="text-gray-400 ml-3 cursor-pointer hover:text-blue-500 transition" />
          </div>

          {/* Medicine Grid */}
          <div className="grid grid-cols-2 gap-6">
            {medicines.map((med, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 relative"
              >
                {med.rx && (
                  <span className="absolute top-4 right-4 bg-purple-100 text-purple-600 text-xs px-3 py-1 rounded-full">
                    Rx
                  </span>
                )}

                <h3 className="font-semibold text-gray-800">
                  {med.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {med.salt}
                </p>

                <p className="text-xl font-bold mt-4">
                  {med.price}
                </p>

                <p className="text-xs text-gray-400">
                  Stock: {med.stock}
                </p>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  className="absolute bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition"
                >
                  + Add
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT CART SECTION */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow p-6 h-fit"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
              <ShoppingCart size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Shopping Cart</h3>
              <p className="text-sm text-gray-500">0 items</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400">
            <ShoppingCart size={50} className="mb-4 opacity-40" />
            <p className="font-medium">Your cart is empty</p>
            <p className="text-sm">
              Add medicines to get started
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}