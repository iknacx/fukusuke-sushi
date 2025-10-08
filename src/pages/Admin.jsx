import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Package, Users, ShoppingCart } from 'lucide-react';

const Admin = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Panel de Administración</h1>
          <p className="text-xl text-gray-600">
            Gestiona tu restaurante desde aquí
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="text-center">
              <ShoppingCart className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Pedidos</CardTitle>
              <CardDescription>
                Gestiona todos los pedidos realizados
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link to="/admin/pedidos">
                <Button className="w-full">Ver Pedidos</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Package className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Productos</CardTitle>
              <CardDescription>
                Administra el menú y los productos
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link to="/admin/productos">
                <Button className="w-full">Ver Productos</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Clientes</CardTitle>
              <CardDescription>
                Administra la base de clientes
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link to="/admin/clientes">
                <Button className="w-full">Ver Clientes</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;