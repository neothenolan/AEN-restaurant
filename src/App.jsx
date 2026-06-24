import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar"; import Footer from "./components/Footer";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import Home from "./pages/Home"; import Menu from "./pages/Menu"; import MenuItemDetails from "./pages/MenuItemDetails";
import Cart from "./pages/Cart"; import Checkout from "./pages/Checkout"; import OrderStatus from "./pages/OrderStatus";
import AdminLogin from "./pages/AdminLogin"; import AdminDashboard from "./pages/AdminDashboard";
import About from "./pages/About"; import Contact from "./pages/Contact"; import NotFound from "./pages/NotFound";

export default function App(){return <div className="app"><Navbar/><main><Routes>
  <Route path="/" element={<Home/>}/><Route path="/menu" element={<Menu/>}/><Route path="/menu/:id" element={<MenuItemDetails/>}/>
  <Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/order-status" element={<OrderStatus/>}/>
  <Route path="/admin-login" element={<AdminLogin/>}/><Route path="/admin" element={<AdminProtectedRoute><AdminDashboard/></AdminProtectedRoute>}/>
  <Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/>
</Routes></main><Footer/></div>}
