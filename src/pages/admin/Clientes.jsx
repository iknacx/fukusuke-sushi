import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';

const Clientes = () => {
  const { users, setUsers } = useApp();
  const customers = users.filter(user => !user.isAdmin);

  const formatDate = (userId) => {
    // Simulamos la fecha de registro basada en el ID
    const timestamp = parseInt(userId);
    return new Date(timestamp).toLocaleDateString('es-CL');
  };

  const toggleUserStatus = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, active: user.active !== false ? false : true }
        : user
    ));
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Gestión de Clientes</h1>
          <p className="text-xl text-gray-600">
            Administra la base de clientes del restaurante
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-primary">
                {customers.length}
              </CardTitle>
              <CardDescription>Total Clientes</CardDescription>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-green-600">
                {customers.filter(c => c.active !== false).length}
              </CardTitle>
              <CardDescription>Clientes Activos</CardDescription>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-gray-600">
                {customers.filter(c => c.active === false).length}
              </CardTitle>
              <CardDescription>Clientes Inactivos</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {customers.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500">No hay clientes registrados</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {customers.map((customer) => (
              <Card key={customer.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{customer.name}</CardTitle>
                      <CardDescription>
                        Registrado: {formatDate(customer.id)}
                      </CardDescription>
                    </div>
                    <Badge variant={customer.active !== false ? 'default' : 'secondary'}>
                      {customer.active !== false ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span>{customer.email}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span>{customer.phone}</span>
                    </div>
                    
                    <div className="flex items-start space-x-2 text-sm">
                      <MapPin className="h-4 w-4 text-gray-500 mt-0.5" />
                      <span className="flex-1">{customer.address}</span>
                    </div>
                    
                    <div className="pt-2">
                      <Button
                        size="sm"
                        variant={customer.active !== false ? "destructive" : "default"}
                        onClick={() => toggleUserStatus(customer.id)}
                        className="w-full"
                      >
                        {customer.active !== false ? 'Desactivar' : 'Activar'}
                      </Button>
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

export default Clientes;