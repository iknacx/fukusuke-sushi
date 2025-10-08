import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

const Pedidos = () => {
  const { orders, setOrders } = useApp();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('es-CL');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'en-preparacion':
        return 'bg-blue-100 text-blue-800';
      case 'en-camino':
        return 'bg-purple-100 text-purple-800';
      case 'entregado':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Gestión de Pedidos</h1>
          <p className="text-xl text-gray-600">
            Administra todos los pedidos del restaurante
          </p>
        </div>

        {orders.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500">No hay pedidos registrados</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Pedido #{order.id}</CardTitle>
                      <CardDescription>
                        Cliente: {order.userName} • {formatDate(order.date)}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Productos:</h4>
                      <ul className="space-y-1">
                        {order.items.map((item, index) => (
                          <li key={index} className="flex justify-between">
                            <span>{item.quantity}x {item.product.name}</span>
                            <span>{formatPrice(item.product.price * item.quantity)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="font-semibold">Total:</span>
                      <span className="text-xl font-bold text-primary">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600">
                        <strong>Dirección:</strong> {order.address}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {order.status === 'pendiente' && (
                        <Button 
                          size="sm" 
                          onClick={() => updateOrderStatus(order.id, 'en-preparacion')}
                        >
                          Marcar en Preparación
                        </Button>
                      )}
                      {order.status === 'en-preparacion' && (
                        <Button 
                          size="sm" 
                          onClick={() => updateOrderStatus(order.id, 'en-camino')}
                        >
                          Marcar en Camino
                        </Button>
                      )}
                      {order.status === 'en-camino' && (
                        <Button 
                          size="sm" 
                          onClick={() => updateOrderStatus(order.id, 'entregado')}
                        >
                          Marcar Entregado
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Pedidos;