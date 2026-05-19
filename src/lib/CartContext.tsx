import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "sonner";
import { doc, getDoc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "./firebase";
import { useAuth } from "./AuthContext";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: any) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const { user } = useAuth();

  // Load cart from Firestore or LocalStorage
  useEffect(() => {
    if (user) {
      const unsubscribe = onSnapshot(doc(db, "carts", user.uid), (doc) => {
        if (doc.exists()) {
          setItems(doc.data().items || []);
        }
      });
      return () => unsubscribe();
    } else {
      const saved = localStorage.getItem("gn_cart");
      if (saved) setItems(JSON.parse(saved));
    }
  }, [user]);

  // Sync with Firestore or LocalStorage on change
  useEffect(() => {
    if (user) {
      setDoc(doc(db, "carts", user.uid), { items, updatedAt: new Date().toISOString() });
    } else {
      localStorage.setItem("gn_cart", JSON.stringify(items));
    }
  }, [items, user]);

  const addToCart = (product: any) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1, image: product.image || product.imageURL }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) => prev.map((i) => {
      if (i.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
