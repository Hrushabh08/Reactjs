import { Navbar } from "../components/Navbar";
import { motion } from "framer-motion";
import { CountUp } from "react-countup";
import {
  DollarSign,
  ShoppingCart,
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Clock,
} from "lucide-react";

export default function Dashboard() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-8">

      <Navbar />

      {/* ===================== WELCOME BANNER ===================== */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.01 }}
        className="relative overflow-hidden rounded-2xl p-8 text-white bg-gradient-to-r from-blue-600 to-teal-500 shadow-2xl"
      >
        {/* Soft animated glow */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-sm opacity-90 mb-2">
            <Clock size={16} />
            {today}
          </div>

          <h2 className="text-3xl font-bold mb-2">
            Good Morning, Admin 👋
          </h2>

          <p className="opacity-90">
            You have 12 new orders and 4 low stock alerts requiring attention today.
          </p>
        </div>
      </motion.div>

      {/* ===================== STATS CARDS ===================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* SALES */}
        <motion.div
          whileHover={{ y: -6, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-2xl transition-all overflow-hidden group"
        >
          <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 transition duration-500 rounded-2xl"></div>

          <div className="flex justify-between mb-4 relative z-10">
            <div>
              <p className="text-sm text-gray-500">Today's Sales</p>
              <h3 className="text-2xl font-bold">
  $3,842
</h3>
            </div>
            <div className="bg-blue-500 text-white p-3 rounded-xl">
              <DollarSign size={20} />
            </div>
          </div>

          <div className="flex items-center text-green-500 text-sm gap-1 relative z-10">
            <TrendingUp size={16} />
            +12.5%
          </div>
        </motion.div>

        {/* ORDERS */}
        <motion.div
          whileHover={{ y: -6, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-2xl transition-all overflow-hidden group"
        >
          <div className="absolute inset-0 bg-green-500 opacity-0 group-hover:opacity-10 transition duration-500 rounded-2xl"></div>

          <div className="flex justify-between mb-4 relative z-10">
            <div>
              <p className="text-sm text-gray-500">Total Orders</p>
              <h3 className="text-2xl font-bold">
                <CountUp end={156} duration={2} />
              </h3>
            </div>
            <div className="bg-green-500 text-white p-3 rounded-xl">
              <ShoppingCart size={20} />
            </div>
          </div>

          <div className="flex items-center text-green-500 text-sm gap-1 relative z-10">
            <TrendingUp size={16} />
            +8.2%
          </div>
        </motion.div>

        {/* LOW STOCK */}
        <motion.div
          whileHover={{ y: -6, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-2xl transition-all overflow-hidden group"
        >
          <div className="absolute inset-0 bg-orange-500 opacity-0 group-hover:opacity-10 transition duration-500 rounded-2xl"></div>

          <div className="flex justify-between mb-4 relative z-10">
            <div>
              <p className="text-sm text-gray-500">Low Stock Items</p>
              <h3 className="text-2xl font-bold">
                <CountUp end={23} duration={2} />
              </h3>
            </div>
            <div className="bg-orange-500 text-white p-3 rounded-xl">
              <Package size={20} />
            </div>
          </div>

          <div className="flex items-center text-red-500 text-sm gap-1 relative z-10">
            <TrendingDown size={16} />
            +5 items
          </div>
        </motion.div>

        {/* EXPIRING */}
        <motion.div
          whileHover={{ y: -6, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-2xl transition-all overflow-hidden group"
        >
          <div className="absolute inset-0 bg-red-500 opacity-0 group-hover:opacity-10 transition duration-500 rounded-2xl"></div>

          <div className="flex justify-between mb-4 relative z-10">
            <div>
              <p className="text-sm text-gray-500">Expiring Soon</p>
              <h3 className="text-2xl font-bold">
                <CountUp end={8} duration={2} />
              </h3>
            </div>
            <div className="bg-red-500 text-white p-3 rounded-xl">
              <AlertTriangle size={20} />
            </div>
          </div>

          <div className="flex items-center text-red-500 text-sm gap-1 relative z-10">
            <TrendingDown size={16} />
            -2 items
          </div>
        </motion.div>

      </div>
    </div>
  );
}