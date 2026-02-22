import { Search, Bell, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";

export default function Topbar() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-white dark:bg-gray-800 shadow-sm">
      
      {/* Search */}
      <div className="flex items-center bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-xl w-96">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search medicines, orders, customers..."
          className="bg-transparent outline-none ml-2 w-full text-sm text-gray-700 dark:text-white"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        {/* Dark Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notification */}
        <div className="relative">
          <Bell className="text-gray-600 dark:text-gray-300 cursor-pointer" />
          <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full animate-pulse"></span>
        </div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-2 rounded-xl shadow-md"
        >
          + New Sale
        </motion.button>
      </div>
    </div>
  );
}