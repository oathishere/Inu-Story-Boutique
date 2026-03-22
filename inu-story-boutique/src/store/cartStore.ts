import { useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

let cart: CartItem[] = [];
let listeners: (() => void)[] = [];

export const cartStore = {
  getCart: () => cart,
  addItem: (product: Product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      cart = cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      cart = [...cart, { ...product, quantity: 1 }];
    }
    emitChange();
  },
  removeItem: (id: string) => {
    cart = cart.filter(item => item.id !== id);
    emitChange();
  },
  updateQuantity: (id: string, quantity: number) => {
    if (quantity <= 0) {
      cartStore.removeItem(id);
      return;
    }
    cart = cart.map(item => 
      item.id === id ? { ...item, quantity } : item
    );
    emitChange();
  },
  clearCart: () => {
    cart = [];
    emitChange();
  },
  subscribe: (listener: () => void) => {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }
};

function emitChange() {
  for (let listener of listeners) {
    listener();
  }
}

export const triggerHeartAnimation = (x: number, y: number) => {
  window.dispatchEvent(new CustomEvent('fly-heart', { detail: { x, y } }));
};

export function useCart() {
  const [items, setItems] = useState(cartStore.getCart());

  useEffect(() => {
    return cartStore.subscribe(() => {
      setItems(cartStore.getCart());
    });
  }, []);

  return {
    items,
    addItem: cartStore.addItem,
    removeItem: cartStore.removeItem,
    updateQuantity: cartStore.updateQuantity,
    clearCart: cartStore.clearCart,
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    count: items.reduce((sum, item) => sum + item.quantity, 0)
  };
}
