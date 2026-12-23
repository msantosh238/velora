// stores/useOrderStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: "delivered" | "shipped" | "processing" | "cancelled";
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  estimatedDelivery?: string;
}

interface OrderState {
  orders: Order[];
  isLoading: boolean;
  error: string | null;

  // Actions
  addOrder: (
    order: Omit<Order, "id" | "orderNumber" | "date" | "status">,
  ) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  getOrderById: (orderId: string) => Order | undefined;
  clearOrders: () => void;
}

// Generate order number
const generateOrderNumber = () => {
  return "ORD-" + Date.now().toString().slice(-8);
};

// Calculate estimated delivery (5-7 business days)
const getEstimatedDelivery = () => {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  return date.toISOString();
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      isLoading: false,
      error: null,

      addOrder: (orderData) => {
        set((state) => {
          const newOrder: Order = {
            id: `order-${Date.now()}`,
            orderNumber: generateOrderNumber(),
            date: new Date().toISOString(),
            status: "processing",
            ...orderData,
            estimatedDelivery: getEstimatedDelivery(),
          };

          return {
            orders: [newOrder, ...state.orders],
          };
        });
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status } : order,
          ),
        }));
      },

      getOrderById: (orderId) => {
        return get().orders.find((order) => order.id === orderId);
      },

      clearOrders: () => {
        set({ orders: [] });
      },
    }),
    {
      name: "order-storage",
      partialize: (state) => ({
        orders: state.orders,
      }),
    },
  ),
);
