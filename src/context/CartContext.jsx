import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { getSizesForFlavor } from '../data/pricing';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const addItem = useCallback(({ categoryId, categoryTitle, flavorName, image, sizeId, qty = 1 }) => {
    const sizes = getSizesForFlavor(categoryId, flavorName);
    const size = sizes.find((s) => s.id === sizeId) || sizes[0];
    const key = `${categoryId}::${flavorName}::${size.id}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          categoryId,
          categoryTitle,
          flavorName,
          image: image || null,
          sizeId: size.id,
          sizeLabel: size.label,
          sizeDetail: size.detail,
          unitPrice: size.price,
          qty,
        },
      ];
    });

    showToast(`${flavorName} (${size.label}) adicionado ao carrinho!`);
  }, [showToast]);

  const updateQty = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        drawerOpen,
        setDrawerOpen,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
        addItem,
        updateQty,
        removeItem,
        clearCart,
        toast,
        dismissToast: () => setToast(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
