// stores/useStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
  sku: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface StoreState {
  // Wishlist
  wishlist: Set<string>;
  wishlistItems: WishlistItem[];
  addToWishlist: (product: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  toggleWishlist: (product: WishlistItem) => void;
  isInWishlist: (id: string) => boolean;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeFromCart: (id: string, size?: string) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
  clearCart: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Wishlist
      wishlist: new Set<string>(),
      wishlistItems: [],

      addToWishlist: (product) => {
        set((state) => {
          const newWishlist = new Set(state.wishlist);
          newWishlist.add(product.id);
          const newItems = state.wishlistItems.some(
            (item) => item.id === product.id,
          )
            ? state.wishlistItems
            : [...state.wishlistItems, product];
          return {
            wishlist: newWishlist,
            wishlistItems: newItems,
          };
        });
      },

      removeFromWishlist: (id) => {
        set((state) => {
          const newWishlist = new Set(state.wishlist);
          newWishlist.delete(id);
          return {
            wishlist: newWishlist,
            wishlistItems: state.wishlistItems.filter((item) => item.id !== id),
          };
        });
      },

      toggleWishlist: (product) => {
        const isIn = get().isInWishlist(product.id);
        if (isIn) {
          get().removeFromWishlist(product.id);
        } else {
          get().addToWishlist(product);
        }
      },

      isInWishlist: (id) => {
        return get().wishlist.has(id);
      },

      // Cart
      cart: [],
      cartCount: 0,
      cartTotal: 0,

      addToCart: (item) => {
        set((state) => {
          const existingItem = state.cart.find(
            (cartItem) =>
              cartItem.id === item.id && cartItem.size === item.size,
          );

          let newCart;
          if (existingItem) {
            newCart = state.cart.map((cartItem) =>
              cartItem.id === item.id && cartItem.size === item.size
                ? {
                    ...cartItem,
                    quantity: cartItem.quantity + (item.quantity || 1),
                  }
                : cartItem,
            );
          } else {
            newCart = [
              ...state.cart,
              {
                ...item,
                quantity: item.quantity || 1,
              },
            ];
          }

          const count = newCart.reduce((sum, i) => sum + i.quantity, 0);
          const total = newCart.reduce(
            (sum, i) => sum + i.price * i.quantity,
            0,
          );

          return {
            cart: newCart,
            cartCount: count,
            cartTotal: total,
          };
        });
      },

      removeFromCart: (id, size) => {
        set((state) => {
          const newCart = size
            ? state.cart.filter(
                (item) => !(item.id === id && item.size === size),
              )
            : state.cart.filter((item) => item.id !== id);

          const count = newCart.reduce((sum, i) => sum + i.quantity, 0);
          const total = newCart.reduce(
            (sum, i) => sum + i.price * i.quantity,
            0,
          );

          return {
            cart: newCart,
            cartCount: count,
            cartTotal: total,
          };
        });
      },

      updateQuantity: (id, size, quantity) => {
        set((state) => {
          const newCart = state.cart.map((item) =>
            item.id === id && item.size === size
              ? { ...item, quantity: Math.max(1, quantity) }
              : item,
          );

          const count = newCart.reduce((sum, i) => sum + i.quantity, 0);
          const total = newCart.reduce(
            (sum, i) => sum + i.price * i.quantity,
            0,
          );

          return {
            cart: newCart,
            cartCount: count,
            cartTotal: total,
          };
        });
      },

      clearCart: () => {
        set({
          cart: [],
          cartCount: 0,
          cartTotal: 0,
        });
      },
    }),
    {
      name: "trailhead-store",
      partialize: (state) => ({
        wishlistItems: state.wishlistItems,
        cart: state.cart,
        cartCount: state.cartCount,
        cartTotal: state.cartTotal,
      }),
    },
  ),
);
