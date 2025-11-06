"use client";

import { createContext, useContext, useMemo, useReducer } from 'react';
import type { Product } from '@/types/product';

interface CartLine {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity?: number; size?: string; color?: string } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_OPEN'; payload?: { open?: boolean } };

const CartContext = createContext<{
  lines: CartLine[];
  subtotal: number;
  itemCount: number;
  isOpen: boolean;
  addItem: (product: Product, options?: { quantity?: number; size?: string; color?: string }) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity = 1, size, color } = action.payload;
      const existingIndex = state.lines.findIndex((line) => line.product.id === product.id);

      if (existingIndex >= 0) {
        const lines = [...state.lines];
        lines[existingIndex] = {
          ...lines[existingIndex],
          quantity: lines[existingIndex].quantity + quantity
        };
        return { ...state, lines, isOpen: true };
      }

      return {
        ...state,
        lines: [
          ...state.lines,
          {
            product,
            quantity,
            selectedSize: size ?? product.sizes[0],
            selectedColor: color ?? product.colors[0]
          }
        ],
        isOpen: true
      };
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        lines: state.lines.filter((line) => line.product.id !== action.payload.productId)
      };
    }
    case 'UPDATE_QUANTITY': {
      return {
        ...state,
        lines: state.lines.map((line) =>
          line.product.id === action.payload.productId ? { ...line, quantity: action.payload.quantity } : line
        )
      };
    }
    case 'CLEAR_CART':
      return { ...state, lines: [] };
    case 'TOGGLE_OPEN':
      return { ...state, isOpen: action.payload?.open ?? !state.isOpen };
    default:
      return state;
  }
}

const initialState: CartState = {
  lines: [],
  isOpen: false
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const value = useMemo(() => {
    const subtotal = state.lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
    const itemCount = state.lines.reduce((sum, line) => sum + line.quantity, 0);

    return {
      lines: state.lines,
      subtotal,
      itemCount,
      isOpen: state.isOpen,
      addItem: (product: Product, options?: { quantity?: number; size?: string; color?: string }) =>
        dispatch({ type: 'ADD_ITEM', payload: { product, ...options } }),
      removeItem: (productId: string) => dispatch({ type: 'REMOVE_ITEM', payload: { productId } }),
      updateQuantity: (productId: string, quantity: number) =>
        dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
      toggleCart: (open?: boolean) => dispatch({ type: 'TOGGLE_OPEN', payload: { open } })
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
