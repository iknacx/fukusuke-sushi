import React, { createContext, useContext, useState } from 'react';
import salmonNigiri from '../assets/salmon-nigiri.jpg';
import californiaRoll from '../assets/california-roll.jpg';
import spicyTuna from '../assets/spicy-tuna.jpg';
import ramen from '../assets/ramen.jpg';
import gyoza from '../assets/gyoza.jpg';

const AppContext = createContext();

const initialProducts = [
  {
    id: '1',
    name: 'Nigiri de Salmón',
    description: 'Delicioso nigiri de salmón fresco sobre arroz',
    price: 3500,
    category: 'nigiri',
    image: salmonNigiri,
    available: true,
  },
  {
    id: '2',
    name: 'California Roll',
    description: 'Roll con cangrejo, aguacate y pepino',
    price: 5900,
    category: 'rolls',
    image: californiaRoll,
    available: true,
  },
  {
    id: '3',
    name: 'Spicy Tuna Roll',
    description: 'Roll de atún picante con sésamo',
    price: 6500,
    category: 'rolls',
    image: spicyTuna,
    available: true,
  },
  {
    id: '4',
    name: 'Ramen Tonkotsu',
    description: 'Ramen con caldo de cerdo, huevo y vegetales',
    price: 7900,
    category: 'platos-calientes',
    image: ramen,
    available: true,
  },
  {
    id: '5',
    name: 'Gyoza (6 unidades)',
    description: 'Empanadillas japonesas rellenas de cerdo',
    price: 4500,
    category: 'entradas',
    image: gyoza,
    available: true,
  },
];

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    {
      id: '1',
      name: 'Admin',
      email: 'admin@fukusuke.com',
      phone: '123456789',
      address: 'Maipú, Santiago',
      password: 'admin123',
      isAdmin: true,
    },
  ]);
  const [orders, setOrders] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const login = (email, password) => {
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const register = (userData) => {
    const existingUser = users.find((u) => u.email === userData.email);
    if (existingUser) {
      return false;
    }
    const newUser = {
      ...userData,
      id: Date.now().toString(),
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const createOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: Date.now().toString(),
    };
    setOrders([...orders, newOrder]);
  };

  const value = {
    products,
    setProducts,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    currentUser,
    login,
    register,
    logout,
    users,
    setUsers,
    orders,
    setOrders,
    createOrder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};