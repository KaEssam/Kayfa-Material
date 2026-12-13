import { create } from 'zustand';

export const useCartStor = create((set) => ({
  cart: [],
  addToCart: (product) =>
    set((state) => {
      const exists = state.cart.find((item) => item.id === product.id);
      if (exists) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
          ),
        };
      }
      return { cart: [...state.cart, { ...product, qty: 1 }] };
    }),

  decreaseQty: (id) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item,
      ),
    })),

  removeFromCart: (id) =>
    set((state) => ({ cart: state.cart.filter((item) => item.id !== id) })),
}));

export const cartsCount = (state) =>
  state.cart.reduce((sum, item) => sum + item.qty, 0);
