"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  CartItem,
  CurrencyCode,
  PromoCodeRule,
  SimulatedOrder,
} from "@/types/ecommerce";
import {
  getProductById,
  validatePromoCode,
} from "@/lib/mock-data/catalog-service";

interface StoreContextValue {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  toggleCurrency: () => void;
  cartItems: CartItem[];
  cartCount: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string, variantId: string, quantity?: number, openDrawer?: boolean) => void;
  addBundle: (items: Array<{ productId: string; variantId: string }>) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  subtotalNpr: number;
  subtotalUsd: number;
  appliedPromo: PromoCodeRule | null;
  discountNpr: number;
  discountUsd: number;
  applyPromo: (code: string) => { valid: boolean; error?: string };
  removePromo: () => void;
  lastOrder: SimulatedOrder | null;
  saveOrder: (order: SimulatedOrder) => void;
  hydrated: boolean;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = "babykit_cart_v1";
const CURRENCY_STORAGE_KEY = "babykit_currency_v1";
const PROMO_STORAGE_KEY = "babykit_promo_v1";
const ORDER_STORAGE_KEY = "babykit_last_order_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("NPR");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<SimulatedOrder | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (savedCurrency === "NPR" || savedCurrency === "USD") {
        setCurrencyState(savedCurrency);
      }
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as CartItem[];
        if (Array.isArray(parsed)) setCartItems(parsed);
      }
      const savedPromo = localStorage.getItem(PROMO_STORAGE_KEY);
      if (savedPromo) setAppliedPromoCode(savedPromo);

      const savedOrder = localStorage.getItem(ORDER_STORAGE_KEY);
      if (savedOrder) {
        setLastOrder(JSON.parse(savedOrder) as SimulatedOrder);
      }
    } catch {
      // Ignore storage read errors in restricted environments
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems, hydrated]);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrency(currency === "NPR" ? "USD" : "NPR");
  }, [currency, setCurrency]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addItem = useCallback(
    (productId: string, variantId: string, quantity = 1, openDrawer = true) => {
      const key = `${productId}__${variantId}`;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { key, productId, variantId, quantity }];
      });
      if (openDrawer) setIsCartOpen(true);
    },
    []
  );

  const addBundle = useCallback(
    (items: Array<{ productId: string; variantId: string }>) => {
      setCartItems((prev) => {
        const next = [...prev];
        for (const entry of items) {
          const key = `${entry.productId}__${entry.variantId}`;
          const idx = next.findIndex((i) => i.key === key);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({
              key,
              productId: entry.productId,
              variantId: entry.variantId,
              quantity: 1,
            });
          }
        }
        return next;
      });
      setIsCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedPromoCode(null);
    try {
      localStorage.removeItem(PROMO_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const { subtotalNpr, subtotalUsd, cartCount } = useMemo(() => {
    let npr = 0;
    let usd = 0;
    let count = 0;
    for (const item of cartItems) {
      const product = getProductById(item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (variant) {
        npr += variant.priceNpr * item.quantity;
        usd += variant.priceUsd * item.quantity;
        count += item.quantity;
      }
    }
    return { subtotalNpr: npr, subtotalUsd: usd, cartCount: count };
  }, [cartItems]);

  const appliedPromo = useMemo(() => {
    if (!appliedPromoCode) return null;
    const result = validatePromoCode(appliedPromoCode, subtotalNpr);
    return result.valid && result.rule ? result.rule : null;
  }, [appliedPromoCode, subtotalNpr]);

  const discountNpr = appliedPromo
    ? Math.round((subtotalNpr * appliedPromo.discountPercent) / 100)
    : 0;
  const discountUsd = appliedPromo
    ? Number(((subtotalUsd * appliedPromo.discountPercent) / 100).toFixed(2))
    : 0;

  const applyPromo = useCallback(
    (code: string) => {
      const result = validatePromoCode(code, subtotalNpr);
      if (result.valid && result.rule) {
        setAppliedPromoCode(result.rule.code);
        try {
          localStorage.setItem(PROMO_STORAGE_KEY, result.rule.code);
        } catch {
          // ignore
        }
        return { valid: true };
      }
      return { valid: false, error: result.error };
    },
    [subtotalNpr]
  );

  const removePromo = useCallback(() => {
    setAppliedPromoCode(null);
    try {
      localStorage.removeItem(PROMO_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const saveOrder = useCallback((order: SimulatedOrder) => {
    setLastOrder(order);
    try {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      currency,
      setCurrency,
      toggleCurrency,
      cartItems,
      cartCount,
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      addBundle,
      updateQuantity,
      removeItem,
      clearCart,
      subtotalNpr,
      subtotalUsd,
      appliedPromo,
      discountNpr,
      discountUsd,
      applyPromo,
      removePromo,
      lastOrder,
      saveOrder,
      hydrated,
    }),
    [
      currency,
      setCurrency,
      toggleCurrency,
      cartItems,
      cartCount,
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      addBundle,
      updateQuantity,
      removeItem,
      clearCart,
      subtotalNpr,
      subtotalUsd,
      appliedPromo,
      discountNpr,
      discountUsd,
      applyPromo,
      removePromo,
      lastOrder,
      saveOrder,
      hydrated,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}

