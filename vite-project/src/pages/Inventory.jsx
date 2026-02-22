import Navbar from "../components/Navbar";
import {
  Search,
  Filter,
  Download,
  Plus,
  Pencil,
  Trash2,
  Package,
  AlertTriangle,
} from "lucide-react";

export default function Inventory() {
  const inventory = [
    {
      name: "Paracetamol 500mg",
      category: "Pain Relief",
      stock: "12 / 50",
      stockStatus: "low",
      expiry: "15/03/2024",
      expiryStatus: "expired",
      batch: "BAT001",
      price: "$5.99",
      rx: "OTC",
    },
    {
      name: "Amoxicillin 250mg",
      category: "Antibiotics",
      stock: "28 / 40",
      stockStatus: "good",
      expiry: "20/06/2024",
      expiryStatus: "normal",
      batch: "BAT002",
      price: "$12.50",
      rx: "Rx",
    },
    {
      name: "Omeprazole 20mg",
      category: "Gastric",
      stock: "15 / 30",
      stockStatus: "medium",
      expiry: "28/02/2024",
      expiryStatus: "expired",
      batch: "BAT003",
      price: "$8.99",
      rx: "OTC",
    },
    {
      name: "Metformin 500mg",
      category: "Diabetes",
      stock: "45 / 60",
      stockStatus: "good",
      expiry: "10/01/2025",
      expiryStatus: "normal",
      batch: "BAT004",
      price: "$6.50",
      rx: "Rx",
    },
    {
      name: "Atorvastatin 20mg",
      category: "Cholesterol",
      stock: "78 / 40",
      stockStatus: "good",
      expiry: "15/03/2025",
      expiryStatus: "normal",
      batch: "BAT005",
      price: "$15.99",
      rx: "Rx",
    },
    {
      name: "Cetirizine 10mg",
      category: "Allergy",
      stock: "120 / 50",
      stockStatus: "good",
      expiry: "01/06/2025",
      expiryStatus: "normal",
      batch: "BAT006",
      price: "$4.50",
      rx: "OTC",
    },
    {
      name: "Ibuprofen 400mg",
      category: "Pain Relief",
      stock: "8 / 30",
      stockStatus: "low",
      expiry: "10/04/2024",
      expiryStatus: "expired",
      batch: "BAT007",
      price: "$7.25",
      rx: "OTC",
    },
    {
      name: "Lisinopril 10mg",
      category: "Blood Pressure",
      stock: "55 / 40",
      stockStatus: "good",
      expiry: "28/02/2025",
      expiryStatus: "normal",
      batch: "BAT008",
      price: "$11.99",
      rx: "Rx",
    },
  ];

  const stockColor = (status) => {
    if (status === "low") return "bg-red-100 text-red-600";
    if (status === "medium") return "bg-yellow-100 text-yellow-600";
    return "bg-green-100 text-green-600";
  };

  const expiryColor = (status) => {
    if (status === "expired") return "bg-red-100 text-red-600";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-8 space-y-8">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Inventory Management</h1>
            <p className="text-gray-500">
              Manage your medicine stock and inventory
            </p>
          </div>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow hover:shadow-md transition">
              <Download size={16} /> Export
            </button>

            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 hover:scale-105 transition">
              <Plus size={16} /> Add Medicine
            </button>
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                <Package size={20} />
              </div>
              <div>
                <p className="text-gray-500 text-sm">Total Items</p>
                <h2 className="text-2xl font-bold">8</h2>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-xl text-yellow-600">
                <AlertTriangle size={20} />
              </div>
              <div>
                <p className="text-gray-500 text-sm">Low Stock</p>
                <h2 className="text-2xl font-bold">3</h2>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-center gap-3">
              <div className="bg-red-100 p-3 rounded-xl text-red-600">
                <AlertTriangle size={20} />
              </div>
              <div>
                <p className="text-gray-500 text-sm">Expiring Soon</p>
                <h2 className="text-2xl font-bold">2</h2>
              </div>
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <div className="flex gap-4">
          <div className="flex items-center bg-white rounded-xl px-4 py-3 shadow w-full">
            <Search size={16} className="text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search by medicine name, salt, or category..."
              className="w-full outline-none text-sm"
            />
          </div>

          <button className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow hover:bg-gray-50 transition">
            <Filter size={16} /> Filters
          </button>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4 text-left">Medicine</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Expiry</th>
                <th>Batch</th>
                <th>Price</th>
                <th>Rx</th>
                <th className="text-right pr-6">Actions</th>
              </tr>
            </thead>

            <tbody>
              {inventory.map((item, index) => (
                <tr
                  key={index}
                  className="border-t hover:bg-blue-50 transition"
                >
                  <td className="p-4 font-medium">{item.name}</td>

                  <td>
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
                      {item.category}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${stockColor(
                        item.stockStatus
                      )}`}
                    >
                      {item.stock}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${expiryColor(
                        item.expiryStatus
                      )}`}
                    >
                      {item.expiry}
                    </span>
                  </td>

                  <td>{item.batch}</td>
                  <td>{item.price}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        item.rx === "Rx"
                          ? "bg-purple-100 text-purple-600"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.rx}
                    </span>
                  </td>

                  <td className="text-right pr-6">
                    <div className="flex justify-end gap-3">
                      <button className="text-gray-500 hover:text-blue-600 transition">
                        <Pencil size={16} />
                      </button>
                      <button className="text-gray-500 hover:text-red-600 transition">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}