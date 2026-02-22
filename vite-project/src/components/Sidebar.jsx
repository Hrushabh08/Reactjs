import {
  LayoutDashboard,
  Boxes,
  CreditCard,
  BarChart3,
  AlertTriangle,
  Users,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r min-h-screen p-6 flex flex-col justify-between">

      {/* Top Section */}
      <div>
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-blue-600">MedFlow</h1>
          <p className="text-sm text-gray-500">Pharmacy AI</p>
        </div>

        <nav className="space-y-2">

          <SidebarItem
            to="/"
            icon={<LayoutDashboard size={18} />}
            label="Dashboard"
          />

          <SidebarItem
            to="/inventory"
            icon={<Boxes size={18} />}
            label="Inventory"
          />

          <SidebarItem
            to="/billing"
            icon={<CreditCard size={18} />}
            label="Billing"
          />

          <SidebarItem
            to="/analytics"
            icon={<BarChart3 size={18} />}
            label="Analytics"
          />

          <SidebarItem
            to="/alerts"
            icon={<AlertTriangle size={18} />}
            label="AI Alerts"
            badge="3"
          />

          <SidebarItem
            to="/customers"
            icon={<Users size={18} />}
            label="Customers"
          />

        </nav>
      </div>

      {/* Bottom Section */}
      <div className="mt-10">
        <SidebarItem
          to="/settings"
          icon={<Settings size={18} />}
          label="Settings"
        />
      </div>

    </div>
  );
}

function SidebarItem({ to, icon, label, badge }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) =>
        `flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200
        ${
          isActive
            ? "bg-blue-500 text-white shadow-md"
            : "text-gray-600 hover:bg-gray-100"
        }`
      }
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>

      {badge && (
        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </NavLink>
  );
}