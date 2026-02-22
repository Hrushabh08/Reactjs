import { NavLink } from "react-router-dom";
import { LayoutDashboard, Boxes, Receipt, BarChart3, Bell, Users, Settings } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Inventory", path: "/inventory", icon: Boxes },
  { name: "Billing", path: "/billing", icon: Receipt },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "AI Alerts", path: "/ai-alerts", icon: Bell },
  { name: "Customers", path: "/customers", icon: Users },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-lg flex flex-col justify-between transition-all duration-300">
      
      {/* Logo */}
      <div>
        <div className="p-6 text-2xl font-bold text-blue-600 dark:text-blue-400">
          MedFlow
          <p className="text-sm text-gray-400">Pharmacy AI</p>
        </div>

        {/* Navigation */}
        <nav className="px-4 space-y-2">
          {navItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={i}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <div className="p-6 border-t dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center">
            AP
          </div>
          <div>
            <p className="font-semibold text-gray-800 dark:text-white">Admin User</p>
            <p className="text-sm text-gray-400">admin@medflow.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}