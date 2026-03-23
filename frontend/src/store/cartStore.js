import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const API_URL = 'http://localhost:5000/api';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cartId: null,
      items: [],
      totals: {
        subtotal: 0,
        tax: 0,
        shipping: 0,
        discount: 0,
        total: 0,
      },
      coupon: null,
      loading: false,
      error: null,

      initializeCart: () => {
        const cartId = localStorage.getItem('cartId');
        if (!cartId) {
          const newCartId = `cart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          localStorage.setItem('cartId', newCartId);
          set({ cartId: newCartId });
        } else {
          set({ cartId });
          get().fetchCart();
        }
      },

      fetchCart: async () => {
        const { cartId } = get();
        if (!cartId) return;
        
        try {
          const response = await fetch(`${API_URL}/cart/${cartId}`);
          const data = await response.json();
          set({
            items: data.items || [],
            totals: data.totals || get().totals,
            coupon: data.coupon || null,
          });
        } catch (error) {
          console.error('Error fetching cart:', error);
        }
      },

      addToCart: async (productId, quantity = 1, variation = null) => {
        const { cartId } = get();
        if (!cartId) {
          const newCartId = `cart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          localStorage.setItem('cartId', newCartId);
          set({ cartId: newCartId });
        }

        try {
          set({ loading: true });
          const response = await fetch(`${API_URL}/cart/${get().cartId}/items`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, quantity, variation }),
          });
          const data = await response.json();
          set({
            items: data.items,
            totals: data.totals,
            coupon: data.coupon || null,
            loading: false,
          });
        } catch (error) {
          set({ error: error.message, loading: false });
        }
      },

      updateQuantity: async (itemId, quantity) => {
        const { cartId } = get();
        try {
          set({ loading: true });
          const response = await fetch(`${API_URL}/cart/${cartId}/items/${itemId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ quantity }),
          });
          const data = await response.json();
          set({
            items: data.items,
            totals: data.totals,
            coupon: data.coupon || null,
            loading: false,
          });
        } catch (error) {
          set({ error: error.message, loading: false });
        }
      },

      removeFromCart: async (itemId) => {
        const { cartId } = get();
        try {
          set({ loading: true });
          const response = await fetch(`${API_URL}/cart/${cartId}/items/${itemId}`, {
            method: 'DELETE',
          });
          const data = await response.json();
          set({
            items: data.items,
            totals: data.totals,
            coupon: data.coupon || null,
            loading: false,
          });
        } catch (error) {
          set({ error: error.message, loading: false });
        }
      },

      applyCoupon: async (code) => {
        const { cartId } = get();
        try {
          set({ loading: true, error: null });
          const response = await fetch(`${API_URL}/cart/${cartId}/apply-coupon`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code }),
          });
          
          if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error);
          }
          
          const data = await response.json();
          set({
            totals: data.totals,
            coupon: data.coupon,
            loading: false,
          });
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },

      removeCoupon: async () => {
        const { cartId } = get();
        try {
          const response = await fetch(`${API_URL}/cart/${cartId}/coupon`, {
            method: 'DELETE',
          });
          const data = await response.json();
          set({
            totals: data.totals,
            coupon: null,
          });
        } catch (error) {
          console.error('Error removing coupon:', error);
        }
      },

      clearCart: () => {
        set({
          items: [],
          totals: { subtotal: 0, tax: 0, shipping: 0, discount: 0, total: 0 },
          coupon: null,
        });
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'clothify-cart',
      partialize: (state) => ({ cartId: state.cartId }),
    }
  )
);
