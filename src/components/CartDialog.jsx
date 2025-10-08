import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useApp } from '../context/AppContext';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export const CartDialog = ({ isOpen, onClose, onLoginClick }) => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, currentUser, createOrder } = useApp();
  const [isOrdering, setIsOrdering] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
    }).format(price);
  };

  const handleOrder = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      onLoginClick();
      return;
    }

    setIsOrdering(true);
    
    const orderData = {
      userId: currentUser.id,
      userName: currentUser.name,
      items: cart,
      total,
      status: 'pendiente',
      date: new Date().toISOString(),
      address: currentUser.address,
    };

    createOrder(orderData);
    clearCart();
    toast.success('¡Pedido realizado con éxito!');
    onClose();
    setIsOrdering(false);
  };

  if (cart.length === 0) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Carrito de Compras</DialogTitle>
            <DialogDescription>
              Tu carrito está vacío
            </DialogDescription>
          </DialogHeader>
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No hay productos en tu carrito</p>
            <Button onClick={onClose}>Continuar Comprando</Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Carrito de Compras</DialogTitle>
          <DialogDescription>
            Revisa tu pedido antes de confirmar
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {cart.map((item) => (
            <div key={item.product.id} className="flex items-center space-x-4 border-b pb-4">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h4 className="font-medium">{item.product.name}</h4>
                <p className="text-sm text-gray-500">
                  {formatPrice(item.product.price)}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                  className="h-8 w-8"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center">{item.quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                  className="h-8 w-8"
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => removeFromCart(item.product.id)}
                  className="h-8 w-8"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-primary">
              {formatPrice(total)}
            </span>
          </div>
          
          {!currentUser && (
            <p className="text-sm text-amber-600 mb-4">
              Debes iniciar sesión para realizar el pedido
            </p>
          )}
          
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => clearCart()}
              className="flex-1"
            >
              Vaciar Carrito
            </Button>
            <Button
              onClick={handleOrder}
              disabled={isOrdering}
              className="flex-1"
            >
              {isOrdering ? 'Procesando...' : 'Realizar Pedido'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};