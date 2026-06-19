import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import EnviosLaPazPage from "./pages/EnviosLaPazPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import TiendaPage from "./pages/TiendaPage";
import SearchPage from "./pages/SearchPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderCompletedPage from "./pages/OrderCompletedPage";
import AdminPedidosPage from "./pages/AdminPedidosPage";
import AccountPage from "./pages/AccountPage";
import WishlistPage from "./pages/WishlistPage";
import ContactPage from "./pages/ContactPage";

import AdminLayout from "./admin/layout/AdminLayout";
import AdminDashboardPage from "./admin/pages/AdminDashboardPage";
import AdminCotizacionesPage from "./admin/pages/AdminCotizacionesPage";
import AdminProductosPage from "./admin/pages/AdminProductosPage";
import AdminClientesPage from "./admin/pages/AdminClientesPage";
import AdminVentasPage from "./admin/pages/AdminVentasPage";
import AdminGastosPage from "./admin/pages/AdminGastosPage";
import AdminComprasPage from "./admin/pages/AdminComprasPage";
import AdminInventarioPage from "./admin/pages/AdminInventarioPage";
import AdminArqueoCajaPage from "./admin/pages/AdminArqueoCajaPage";
import AdminReportesPage from './admin/pages/AdminReportesPage';
import AdminConfiguracionesPage from "./admin/pages/AdminConfiguracionesPage";

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter>
          <ScrollToTop />

          <Routes>
            {/* Login */}
            <Route path="/" element={<LoginPage />} />

            {/* Tienda protegida */}
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/envios-la-paz"
              element={
                <ProtectedRoute>
                  <EnviosLaPazPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/contacto"
              element={
                <ProtectedRoute>
                  <ContactPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/producto/:id"
              element={
                <ProtectedRoute>
                  <ProductDetailPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tienda"
              element={
                <ProtectedRoute>
                  <TiendaPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tienda/:categoria"
              element={
                <ProtectedRoute>
                  <TiendaPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tienda/:categoria/:subcategoria"
              element={
                <ProtectedRoute>
                  <TiendaPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/marca/:marca"
              element={
                <ProtectedRoute>
                  <TiendaPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/buscar"
              element={
                <ProtectedRoute>
                  <SearchPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/carrito"
              element={
                <ProtectedRoute>
                  <CartPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/confirmacion"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/pedido-completado"
              element={
                <ProtectedRoute>
                  <OrderCompletedPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/cuenta"
              element={
                <ProtectedRoute>
                  <AccountPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/lista-deseos"
              element={
                <ProtectedRoute>
                  <WishlistPage />
                </ProtectedRoute>
              }
            />

            {/* Panel administrativo */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route index element={<AdminDashboardPage />} />
              <Route path="productos" element={<AdminProductosPage />} />
              <Route path="clientes" element={<AdminClientesPage />} />
              <Route path="cotizaciones" element={<AdminCotizacionesPage />} />
              <Route path="ventas" element={<AdminVentasPage />} />
              <Route path="gastos" element={<AdminGastosPage />} />
              <Route path="compras" element={<AdminComprasPage />} />
              <Route path="inventario" element={<AdminInventarioPage />} />
              <Route path="arqueo-caja" element={<AdminArqueoCajaPage />} />
              <Route path="arqueos-caja" element={<AdminArqueoCajaPage />} />
              <Route path="pedidos" element={<AdminPedidosPage />} />
              <Route path="reportes" element={<AdminReportesPage />} />
              <Route path="configuraciones" element={<AdminConfiguracionesPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
