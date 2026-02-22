import { Bell, Moon } from "lucide-react";

export default function Navbar() {
  return (
    <div className="bg-white border-b px-8 py-4 flex justify-between items-center">

      {/* Search */}
      <input
        type="text"
        placeholder="Search medicines, orders, customers..."
        className="w-1/2 bg-gray-100 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Right Side */}
      <div className="flex items-center gap-6">

        <Moon className="text-gray-500 cursor-pointer" size={20} />
        <Bell className="text-gray-500 cursor-pointer" size={20} />

        <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl shadow-md transition-all">
          + New Sale
        </button>

      </div>
    </div>
  );
}