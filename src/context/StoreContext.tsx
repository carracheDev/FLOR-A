import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD,
  INITIAL_ADDRESSES,
  INITIAL_ADMIN_CUSTOMERS,
  INITIAL_CAMPAIGNS,
  INITIAL_CUSTOMER,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  OCCASIONS,
} from '../data/mockData';
import { loadFromStorage, saveToStorage } from '../services/storageService';
import {
  AdminCustomerRecord,
  CartItem,
  CustomerAddress,
  CustomerProfile,
  DeliveryDetails,
  OccasionCategory,
  Order,
  OrderStatus,
  Product,
  PromoCampaign,
} from '../types';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  currentPath: string;
  queryParams: URLSearchParams;
  navigate: (to: string) => void;
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  categories: OccasionCategory[];
  addCategory: (category: OccasionCategory) => void;
  updateCategory: (category: OccasionCategory) => void;
  deleteCategory: (categoryId: string) => void;
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, 'id'>, openDrawer?: boolean) => void;
  updateCartQty: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartCount: number;
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  orders: Order[];
  createOrder: (params: {
    delivery: DeliveryDetails;
    channel: 'Démonstration Web' | 'WhatsApp';
    discount: number;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderDelivery: (orderId: string, delivery: Partial<DeliveryDetails>) => void;
  customer: CustomerProfile;
  updateCustomer: (profile: Partial<CustomerProfile>) => void;
  addresses: CustomerAddress[];
  addAddress: (address: Omit<CustomerAddress, 'id'>) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
  campaigns: PromoCampaign[];
  addCampaign: (campaign: Omit<PromoCampaign, 'id'>) => void;
  toggleCampaign: (campaignId: string) => void;
  appliedPromoCode: string | null;
  applyPromoCode: (code: string) => { valid: boolean; message: string; discountPercent: number };
  clearPromoCode: () => void;
  adminCustomers: AdminCustomerRecord[];
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'error') => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function parseLocation() {
  const path = window.location.pathname || '/';
  const search = window.location.search || '';
  return {
    path,
    query: new URLSearchParams(search),
  };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [routeState, setRouteState] = useState(parseLocation);

  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>('products', INITIAL_PRODUCTS)
  );
  const [categories, setCategories] = useState<OccasionCategory[]>(() =>
    loadFromStorage<OccasionCategory[]>('categories', OCCASIONS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>('cart', [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>('wishlist', ['prod-1', 'prod-7'])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage<Order[]>('orders', INITIAL_ORDERS)
  );
  const [customer, setCustomer] = useState<CustomerProfile>(() =>
    loadFromStorage<CustomerProfile>('customer', INITIAL_CUSTOMER)
  );
  const [addresses, setAddresses] = useState<CustomerAddress[]>(() =>
    loadFromStorage<CustomerAddress[]>('addresses', INITIAL_ADDRESSES)
  );
  const [campaigns, setCampaigns] = useState<PromoCampaign[]>(() =>
    loadFromStorage<PromoCampaign[]>('campaigns', INITIAL_CAMPAIGNS)
  );
  const [adminCustomers, setAdminCustomers] = useState<AdminCustomerRecord[]>(() =>
    loadFromStorage<AdminCustomerRecord[]>('admin_customers', INITIAL_ADMIN_CUSTOMERS)
  );
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRouteState(parseLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => saveToStorage('products', products), [products]);
  useEffect(() => saveToStorage('categories', categories), [categories]);
  useEffect(() => saveToStorage('cart', cart), [cart]);
  useEffect(() => saveToStorage('wishlist', wishlistIds), [wishlistIds]);
  useEffect(() => saveToStorage('orders', orders), [orders]);
  useEffect(() => saveToStorage('customer', customer), [customer]);
  useEffect(() => saveToStorage('addresses', addresses), [addresses]);
  useEffect(() => saveToStorage('campaigns', campaigns), [campaigns]);
  useEffect(() => saveToStorage('admin_customers', adminCustomers), [adminCustomers]);

  const showToast = useCallback((text: string, tone: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    window.history.pushState({}, '', `${url.pathname}${url.search}`);
    setRouteState({
      path: url.pathname,
      query: new URLSearchParams(url.search),
    });
    setIsCartOpen(false);
    setIsSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => [product, ...prev]);
      showToast(`Bouquet « ${product.name} » ajouté au catalogue.`);
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
      showToast(`Bouquet « ${product.name} » mis à jour.`);
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Produit retiré du catalogue.', 'info');
    },
    [showToast]
  );

  const addCategory = useCallback(
    (category: OccasionCategory) => {
      setCategories((prev) => [...prev, category]);
      showToast(`Catégorie « ${category.name} » créée.`);
    },
    [showToast]
  );

  const updateCategory = useCallback(
    (category: OccasionCategory) => {
      setCategories((prev) => prev.map((c) => (c.id === category.id ? category : c)));
      showToast(`Catégorie « ${category.name} » mise à jour.`);
    },
    [showToast]
  );

  const deleteCategory = useCallback(
    (categoryId: string) => {
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));
      showToast('Catégorie supprimée.', 'info');
    },
    [showToast]
  );

  const addToCart = useCallback(
    (item: Omit<CartItem, 'id'>, openDrawer = true) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (i) =>
            i.productId === item.productId &&
            i.size === item.size &&
            (i.message || '') === (item.message || '') &&
            JSON.stringify(i.customDetails || null) === JSON.stringify(item.customDetails || null)
        );
        if (existingIndex > -1) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + item.quantity,
          };
          return next;
        }
        return [
          ...prev,
          {
            ...item,
            id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          },
        ];
      });
      if (openDrawer) {
        setIsCartOpen(true);
      }
      showToast(`« ${item.name} » ajouté à votre panier.`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== itemId));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)));
  }, []);

  const removeFromCart = useCallback(
    (itemId: string) => {
      setCart((prev) => prev.filter((i) => i.id !== itemId));
      showToast('Article retiré du panier.', 'info');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromoCode(null);
  }, []);

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Retiré de votre liste de souhaits.', 'info');
          return prev.filter((id) => id !== productId);
        }
        showToast('Ajouté à votre liste de souhaits.');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const createOrder = useCallback(
    (params: {
      delivery: DeliveryDetails;
      channel: 'Démonstration Web' | 'WhatsApp';
      discount: number;
    }): Order => {
      const zone = DELIVERY_ZONES.find((z) => z.id === params.delivery.zoneId);
      const baseFee = zone ? zone.fee : 1500;
      const deliveryFee = cartSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : baseFee;
      const total = Math.max(0, cartSubtotal + deliveryFee - params.discount);
      const orderNumber = `FLR-2026-${Math.floor(1050 + Math.random() * 8900)}`;

      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber,
        createdAt: new Date().toISOString(),
        status: 'En attente',
        channel: params.channel,
        items: [...cart],
        subtotal: cartSubtotal,
        deliveryFee,
        discount: params.discount,
        total,
        delivery: params.delivery,
        isDemo: true,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCustomer((prev) => ({
        ...prev,
        ordersCount: prev.ordersCount + 1,
        totalSpentDemo: prev.totalSpentDemo + total,
      }));
      setAdminCustomers((prev) => {
        const existing = prev.find((c) => c.phone === params.delivery.phone);
        if (existing) {
          return prev.map((c) =>
            c.id === existing.id
              ? {
                  ...c,
                  ordersCount: c.ordersCount + 1,
                  totalSpent: c.totalSpent + total,
                  lastOrderDate: new Date().toISOString().slice(0, 10),
                }
              : c
          );
        }
        return [
          {
            id: `cust-${Date.now()}`,
            name: params.delivery.customerName,
            email: customer.email,
            phone: params.delivery.phone,
            city: params.delivery.zoneLabel.split('—')[0].trim(),
            ordersCount: 1,
            totalSpent: total,
            lastOrderDate: new Date().toISOString().slice(0, 10),
          },
          ...prev,
        ];
      });
      clearCart();
      return newOrder;
    },
    [cart, cartSubtotal, clearCart, customer.email]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
      showToast(`Statut de commande mis à jour : ${status}`);
    },
    [showToast]
  );

  const updateOrderDelivery = useCallback(
    (orderId: string, delivery: Partial<DeliveryDetails>) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, delivery: { ...o.delivery, ...delivery } } : o
        )
      );
      showToast('Informations de livraison mises à jour.');
    },
    [showToast]
  );

  const updateCustomer = useCallback(
    (profile: Partial<CustomerProfile>) => {
      setCustomer((prev) => ({ ...prev, ...profile }));
      showToast('Profil enregistré.');
    },
    [showToast]
  );

  const addAddress = useCallback(
    (address: Omit<CustomerAddress, 'id'>) => {
      const newAddr: CustomerAddress = {
        ...address,
        id: `addr-${Date.now()}`,
      };
      setAddresses((prev) => {
        const cleaned = address.isDefault
          ? prev.map((a) => ({ ...a, isDefault: false }))
          : prev;
        return [newAddr, ...cleaned];
      });
      showToast('Nouvelle adresse ajoutée.');
    },
    [showToast]
  );

  const removeAddress = useCallback(
    (addressId: string) => {
      setAddresses((prev) => prev.filter((a) => a.id !== addressId));
      showToast('Adresse supprimée.', 'info');
    },
    [showToast]
  );

  const setDefaultAddress = useCallback(
    (addressId: string) => {
      setAddresses((prev) =>
        prev.map((a) => ({ ...a, isDefault: a.id === addressId }))
      );
      showToast('Adresse principale mise à jour.');
    },
    [showToast]
  );

  const addCampaign = useCallback(
    (campaign: Omit<PromoCampaign, 'id'>) => {
      setCampaigns((prev) => [{ ...campaign, id: `camp-${Date.now()}` }, ...prev]);
      showToast(`Campagne « ${campaign.code} » créée.`);
    },
    [showToast]
  );

  const toggleCampaign = useCallback((campaignId: string) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === campaignId ? { ...c, active: !c.active } : c))
    );
  }, []);

  const applyPromoCode = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      const found = campaigns.find((c) => c.code.toUpperCase() === normalized && c.active);
      if (!found) {
        return {
          valid: false,
          message: 'Code promotionnel invalide ou expiré.',
          discountPercent: 0,
        };
      }
      setAppliedPromoCode(found.code);
      return {
        valid: true,
        message: `Code ${found.code} appliqué (-${found.discountPercent} %).`,
        discountPercent: found.discountPercent,
      };
    },
    [campaigns]
  );

  const clearPromoCode = useCallback(() => {
    setAppliedPromoCode(null);
  }, []);

  const value: StoreContextValue = {
    currentPath: routeState.path,
    queryParams: routeState.query,
    navigate,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    cart,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartSubtotal,
    cartCount,
    wishlistIds,
    toggleWishlist,
    orders,
    createOrder,
    updateOrderStatus,
    updateOrderDelivery,
    customer,
    updateCustomer,
    addresses,
    addAddress,
    removeAddress,
    setDefaultAddress,
    campaigns,
    addCampaign,
    toggleCampaign,
    appliedPromoCode,
    applyPromoCode,
    clearPromoCode,
    adminCustomers,
    isSearchOpen,
    setIsSearchOpen,
    toast,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
