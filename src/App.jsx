import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AuthDialog } from "./components/AuthDialog";
import { CartDialog } from "./components/CartDialog";
import { Toaster } from "sonner";
import Index from "./pages/Index";
import Menu from "./pages/Menu";
import Contacto from "./pages/Contacto";
import Admin from "./pages/Admin";
import Pedidos from "./pages/admin/Pedidos";
import Productos from "./pages/admin/Productos";
import Clientes from "./pages/admin/Clientes";
import NotFound from "./pages/NotFound";

const AppContent = () => {
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [isCartDialogOpen, setIsCartDialogOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar
        onLoginClick={() => setIsAuthDialogOpen(true)}
        onCartClick={() => setIsCartDialogOpen(true)}
      />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/pedidos" element={<Pedidos />} />
          <Route path="/admin/productos" element={<Productos />} />
          <Route path="/admin/clientes" element={<Clientes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <AuthDialog
        isOpen={isAuthDialogOpen}
        onClose={() => setIsAuthDialogOpen(false)}
      />
      <CartDialog
        isOpen={isCartDialogOpen}
        onClose={() => setIsCartDialogOpen(false)}
        onLoginClick={() => {
          setIsCartDialogOpen(false);
          setIsAuthDialogOpen(true);
        }}
      />
      <Toaster />
    </div>
  );
};

const App = () => (
  <AppProvider>
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  </AppProvider>
);

export default App;
