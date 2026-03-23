import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const API_URL = 'http://localhost:5000/api';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const response = await fetch(`${API_URL}/customers/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
          });

          if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Login failed');
          }

          const user = await response.json();
          set({ user, isAuthenticated: true, loading: false });
          return user;
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },

      register: async (email, password, firstName, lastName) => {
        set({ loading: true, error: null });
        try {
          const response = await fetch(`${API_URL}/customers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, firstName, lastName }),
          });

          if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Registration failed');
          }

          const user = await response.json();
          set({ user, isAuthenticated: true, loading: false });
          return user;
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null });
        localStorage.removeItem('clothify-auth');
      },

      fetchProfile: async () => {
        const { user } = get();
        if (!user?.id) return;

        try {
          const response = await fetch(`${API_URL}/customers/${user.id}`);
          if (response.ok) {
            const profile = await response.json();
            set({ user: profile });
          }
        } catch (error) {
          console.error('Error fetching profile:', error);
        }
      },

      updateProfile: async (updates) => {
        const { user } = get();
        if (!user?.id) return;

        try {
          const response = await fetch(`${API_URL}/customers/${user.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates),
          });

          if (!response.ok) {
            throw new Error('Failed to update profile');
          }

          const profile = await response.json();
          set({ user: profile });
          return profile;
        } catch (error) {
          throw error;
        }
      },

      changePassword: async (currentPassword, newPassword) => {
        const { user } = get();
        if (!user?.id) return;

        try {
          const response = await fetch(`${API_URL}/customers/${user.id}/password`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword, newPassword }),
          });

          if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to change password');
          }

          return await response.json();
        } catch (error) {
          throw error;
        }
      },

      addAddress: async (address) => {
        const { user } = get();
        if (!user?.id) return;

        try {
          const response = await fetch(`${API_URL}/customers/${user.id}/addresses`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(address),
          });

          if (!response.ok) {
            throw new Error('Failed to add address');
          }

          const profile = await response.json();
          set({ user: profile });
          return profile;
        } catch (error) {
          throw error;
        }
      },

      updateAddress: async (addressId, address) => {
        const { user } = get();
        if (!user?.id) return;

        try {
          const response = await fetch(`${API_URL}/customers/${user.id}/addresses/${addressId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(address),
          });

          if (!response.ok) {
            throw new Error('Failed to update address');
          }

          const profile = await response.json();
          set({ user: profile });
          return profile;
        } catch (error) {
          throw error;
        }
      },

      deleteAddress: async (addressId) => {
        const { user } = get();
        if (!user?.id) return;

        try {
          const response = await fetch(`${API_URL}/customers/${user.id}/addresses/${addressId}`, {
            method: 'DELETE',
          });

          if (!response.ok) {
            throw new Error('Failed to delete address');
          }

          const profile = await response.json();
          set({ user: profile });
          return profile;
        } catch (error) {
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'clothify-auth',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);
