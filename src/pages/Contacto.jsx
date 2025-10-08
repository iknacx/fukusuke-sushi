import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const Contacto = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Contáctanos</h1>
          <p className="text-xl text-gray-600">
            Estamos aquí para atenderte
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="text-center">
              <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle>Ubicación</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                Maipú, Santiago<br />
                Chile
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Phone className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle>Teléfono</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                +56 9 1234 5678
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle>Horarios</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                Lunes - Domingo<br />
                12:00 - 22:00
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Mail className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle>Email</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                info@fukusuke.com
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Información Adicional</CardTitle>
            <CardDescription>
              Todo lo que necesitas saber sobre nuestro servicio
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">🚚 Delivery</h3>
              <p className="text-gray-600">
                Realizamos entregas gratuitas en un radio de 3km. 
                Para distancias mayores, consulta el costo adicional.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">💳 Métodos de Pago</h3>
              <p className="text-gray-600">
                Aceptamos efectivo, tarjetas de débito, crédito y transferencias.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">⏱️ Tiempo de Entrega</h3>
              <p className="text-gray-600">
                Nuestro compromiso es entregar tu pedido en 45 minutos o menos.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">🍱 Pedidos Especiales</h3>
              <p className="text-gray-600">
                Para pedidos grandes o eventos especiales, contáctanos con anticipación.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contacto;