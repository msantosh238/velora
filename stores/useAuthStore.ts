// stores/useAuthStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (token: string, newPassword: string) => Promise<void>;
  clearError: () => void;
  updateUser: (userData: Partial<User>) => void;
  setAuth: (user: User | null, isAuthenticated: boolean) => void;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
}

// Mock user data for demo
const mockUsers: User[] = [
  {
    id: "1",
    email: "demo@trailhead.com",
    firstName: "Demo",
    lastName: "User",
    phone: "(555) 123-4567",
    createdAt: new Date().toISOString(),
  },
];

// Store passwords in memory for demo
const mockPasswords: Record<string, string> = {
  "demo@trailhead.com": "password123",
};

// Helper to set cookie
const setAuthCookie = (value: string) => {
  document.cookie = `auth-storage=${value}; path=/; max-age=604800; SameSite=Lax`; // 7 days
};

// Helper to remove cookie
const removeAuthCookie = () => {
  document.cookie = "auth-storage=; path=/; max-age=0";
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      setAuth: (user: User | null, isAuthenticated: boolean) => {
        set({ user, isAuthenticated });
        if (user && isAuthenticated) {
          setAuthCookie("authenticated");
        } else {
          removeAuthCookie();
        }
      },

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });

        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000));

          // Check if user exists
          const user = mockUsers.find((u) => u.email === email);
          const storedPassword = mockPasswords[email];

          if (!user || !storedPassword || storedPassword !== password) {
            throw new Error("Invalid email or password");
          }

          // Set auth state
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          // Set cookie for middleware
          setAuthCookie("authenticated");
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Login failed",
          });
          throw error;
        }
      },

      register: async (userData: RegisterData) => {
        set({ isLoading: true, error: null });

        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000));

          // Check if user already exists
          if (mockUsers.some((u) => u.email === userData.email)) {
            throw new Error("User with this email already exists");
          }

          if (userData.password !== userData.confirmPassword) {
            throw new Error("Passwords do not match");
          }

          if (userData.password.length < 6) {
            throw new Error("Password must be at least 6 characters");
          }

          // Create new user
          const newUser: User = {
            id: String(mockUsers.length + 1),
            email: userData.email,
            firstName: userData.firstName,
            lastName: userData.lastName,
            phone: userData.phone || "",
            createdAt: new Date().toISOString(),
          };

          // Save to mock database
          mockUsers.push(newUser);
          mockPasswords[userData.email] = userData.password;

          set({
            user: newUser,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          // Set cookie for middleware
          setAuthCookie("authenticated");
        } catch (error) {
          set({
            isLoading: false,
            error:
              error instanceof Error ? error.message : "Registration failed",
          });
          throw error;
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          error: null,
        });
        // Remove cookie
        removeAuthCookie();
        // Remove localStorage
        localStorage.removeItem("auth-storage");
      },

      forgotPassword: async (email: string) => {
        set({ isLoading: true, error: null });

        try {
          await new Promise((resolve) => setTimeout(resolve, 1000));

          const user = mockUsers.find((u) => u.email === email);
          if (!user) {
            throw new Error("No account found with this email");
          }

          console.log(`Password reset email sent to ${email}`);

          set({ isLoading: false, error: null });
        } catch (error) {
          set({
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : "Failed to send reset email",
          });
          throw error;
        }
      },

      resetPassword: async (token: string, newPassword: string) => {
        set({ isLoading: true, error: null });

        try {
          await new Promise((resolve) => setTimeout(resolve, 1000));
          console.log(`Password reset with token: ${token}`);
          set({ isLoading: false, error: null });
        } catch (error) {
          set({
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : "Failed to reset password",
          });
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },

      updateUser: (userData: Partial<User>) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
