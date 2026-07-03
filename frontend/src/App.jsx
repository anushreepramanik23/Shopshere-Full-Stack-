import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Shipping from "./pages/Shipping";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Dashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";
import Analytics from "./pages/admin/Analytics";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar />

          <Routes>
           <Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/products" element={<Products />} />
<Route path="/product/:id" element={<ProductDetails />}/>
<Route path="/cart" element={<Cart />} />
<Route path="/shipping" element={<Shipping />} />
<Route path="/checkout" element={<Checkout />} />
<Route path="/orders" element={<Orders />} />
<Route path="/admin" element={<Dashboard />} />
<Route path="/admin/products" element={<AdminProducts />} />
<Route path="/admin/orders" element={<AdminOrders />} />
<Route path="/admin/users" element={<AdminUsers />} />
<Route path="/admin/analytics" element={<Analytics />} />

         </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;