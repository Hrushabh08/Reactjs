import Navbar from "../components/Navbar";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  DollarSign,
  ShoppingCart,
  BarChart3,
  RotateCcw,
  Calendar,
  Download,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Analytics() {

  const dailyData = [
    { day: "Mon", revenue: 1200 },
    { day: "Tue", revenue: 1800 },
    { day: "Wed", revenue: 1400 },
    { day: "Thu", revenue: 2200 },
    { day: "Fri", revenue: 1900 },
    { day: "Sat", revenue: 2800 },
    { day: "Sun", revenue: 1600 },
  ];

  const monthlyData = [
    { month: "Jan", revenue: 30000 },
    { month: "Feb", revenue: 35000 },
    { month: "Mar", revenue: 38000 },
    { month: "Apr", revenue: 32000 },
    { month: "May", revenue: 45000 },
    { month: "Jun", revenue: 48000 },
  ];

  const categoryData = [
    { name: "Pain Relief", value: 35 },
    { name: "Antibiotics", value: 25 },
    { name: "Gastric", value: 20 },
    { name: "Diabetes", value: 12 },
    { name: "Others", value: 8 },
  ];

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#6b7280"];

  const metrics = [
    {
      title: "Total Revenue",
      value: "$12,890",
      growth: "+12.5%",
      positive: true,
      icon: <DollarSign size={18} />,
    },
    {
      title: "Total Orders",
      value: "441",
      growth: "+8.2%",
      positive: true,
      icon: <ShoppingCart size={18} />,
    },
    {
      title: "Avg Order Value",
      value: "$29.23",
      growth: "+3.1%",
      positive: true,
      icon: <BarChart3 size={18} />,
    },
    {
      title: "Return Rate",
      value: "2.4%",
      growth: "-0.5%",
      positive: false,
      icon: <RotateCcw size={18} />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-8 space-y-8">

        {/* HEADER */}
        <div className="flex justify-between items-start">

          <div>
            <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
            <p className="text-gray-500 text-sm">
              Track your pharmacy performance and insights
            </p>
          </div>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-300 transition">
              <Calendar size={16} />
              Last 7 Days
            </button>

            <button className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-300 transition">
              <Download size={16} />
              Export Report
            </button>
          </div>
        </div>

        {/* METRIC CARDS */}
        <div className="grid grid-cols-4 gap-6">
          {metrics.map((card, i) => (
            <motion.div
              key={i}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition"
            >
              {/* Growth */}
              <div
                className={`absolute top-4 right-4 text-sm font-semibold ${
                  card.positive ? "text-green-500" : "text-red-500"
                }`}
              >
                {card.growth}
              </div>

              {/* Icon */}
              <div className="bg-blue-100 text-blue-600 p-3 rounded-xl w-fit mb-4">
                {card.icon}
              </div>

              <h2 className="text-2xl font-bold">{card.value}</h2>
              <p className="text-gray-500 text-sm">{card.title}</p>
            </motion.div>
          ))}
        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-2 gap-8">

          {/* Daily Revenue */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-semibold mb-4">Daily Revenue</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Trend */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-semibold mb-4">Monthly Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-2 gap-8">

          {/* Top Selling */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-semibold mb-6">Top Selling Medicines</h3>

            {[
              { name: "Paracetamol", value: 80 },
              { name: "Amoxicillin", value: 65 },
              { name: "Omeprazole", value: 50 },
              { name: "Cetirizine", value: 45 },
              { name: "Metformin", value: 40 },
            ].map((item, i) => (
              <div key={i} className="mb-4">
                <p className="text-sm mb-1">{item.name}</p>
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1 }}
                    className="bg-blue-500 h-2 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-semibold mb-4">Sales by Category</h3>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  outerRadius={100}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}