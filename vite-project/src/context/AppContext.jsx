import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  const [inventory, setInventory] = useState([
    { id: 1, name: "Paracetamol 500mg", stock: 12, price: 5.99 },
    { id: 2, name: "Ibuprofen 400mg", stock: 30, price: 7.25 },
    { id: 3, name: "Metformin 500mg", stock: 60, price: 6.5 },
    { id: 4, name: "Amoxicillin 250mg", stock: 20, price: 12.5 },
  ]);

  const [cart, setCart] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // Auto-generate AI alerts based on low stock
  useEffect(() => {
    const lowStock = inventory.filter((item) => item.stock < 20);

    const newAlerts = lowStock.map((item) => ({
      id: item.id,
      message: `${item.name} stock is low (${item.stock} left)`,
      type: "warning",
    }));

    setAlerts(newAlerts);
  }, [inventory]);

  return (
    <AppContext.Provider
      value={{
        darkMode,
        setDarkMode,
        inventory,
        setInventory,
        cart,
        setCart,
        alerts,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};