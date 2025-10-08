import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu as MenuIcon } from 'lucide-react';
import { Button } from './ui/button';
import { useApp } from '../context/AppContext';

export const Navbar = ({ onLoginClick, onCartClick }) => {
  const { cart, currentUser, logout } = useApp();
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-primary">
            Fukusuke Sushi
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition-colors">
              Inicio
            </Link>
            <Link to="/menu" className="text-gray-700 hover:text-primary transition-colors">
              Menú
            </Link>
            <Link to="/contacto" className="text-gray-700 hover:text-primary transition-colors">
              Contacto
            </Link>
            {currentUser?.isAdmin && (
              <Link to="/admin" className="text-gray-700 hover:text-primary transition-colors">
                Admin
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onCartClick}
              className="relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Button>
            
            {currentUser ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Hola, {currentUser.name}</span>
                <Button variant="ghost" onClick={logout} className="text-sm">
                  Cerrar Sesión
                </Button>
              </div>
            ) : (
              <Button variant="ghost" onClick={onLoginClick}>
                <User className="h-5 w-5 mr-2" />
                Iniciar Sesión
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};