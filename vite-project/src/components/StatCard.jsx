import { motion } from "framer-motion";

export default function StatCard({ title, value, icon, color }) {
  const Icon = icon;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md flex justify-between items-center transition"
    >
      <div>
        <p className="text-gray-500 dark:text-gray-400">{title}</p>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{value}</h2>
      </div>

      <div className={`p-4 rounded-xl ${color} text-white`}>
        <Icon size={22} />
      </div>
    </motion.div>
  );
}