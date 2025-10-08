import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Fukusuke Sushi</h3>
            <p className="text-gray-300">
              La mejor experiencia de sushi en Maipú. Frescura y calidad en cada bocado.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="text-gray-300 space-y-2">
              <p>📍 Maipú, Santiago</p>
              <p>📞 +56 9 1234 5678</p>
              <p>✉ info@fukusuke.com</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Horarios</h4>
            <div className="text-gray-300 space-y-2">
              <p>Lunes - Domingo</p>
              <p>12:00 - 22:00</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-300">
          <p>&copy; 2024 Fukusuke Sushi. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};