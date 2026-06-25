import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import ProductList from "../pages/Product/ProductList";
import ProductDetails from "../pages/Product/ProductDetails";
import ProductLayout from "../layouts/ProductLayout";
import AllProduct from "../pages/Product/ProductCategory/AllProducts";
import Books from "../pages/Product/ProductCategory/Books";
import Clothing from "../pages/Product/ProductCategory/Clothing";
import Electronic from "../pages/Product/ProductCategory/Electronics";
import Login from "../pages/Auth/Login";
import AdminPortal from "../pages/Admin/AdminPortal";
import CustomerPortal from "../pages/Customer/CustomerPortal";
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/products1" element={<ProductList />} />
      <Route path="/products" element={<ProductLayout />}>
        <Route index element={<AllProduct />}></Route>
        <Route path="books" element={<Books />}></Route>
        <Route path="clothing" element={<Clothing />}></Route>
        <Route path="electronic" element={<Electronic />}></Route>
      </Route>
      <Route
        path="/products/item/:id"
        element={
          <ProtectedRoute>
            <ProductDetails />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <RoleBasedRoute allowedRoles={["admin"]}>
            <AdminPortal />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/customer"
        element={
          <RoleBasedRoute allowedRoles={["customer"]}>
            <CustomerPortal />
          </RoleBasedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
