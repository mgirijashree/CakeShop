import React from "react";
import AppRoutes from "./routes/AppRoutes";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>

      <div className="App">
        <AppRoutes />
      </div>

    </CartProvider>
  );
}

export default App;