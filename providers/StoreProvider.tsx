"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  AuthQuery,
  BrandQuery,
  CartQuery,
  CategoryQuery,
  ProductQuery,
  WishlistQuery,
} from "@/apiService";
import { AppRoutes } from "@/routes/routes";
import type { IAuthUser } from "@/apiService/auth/authTypes";
import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import {
  mapBackendBrand,
  mapBackendProductToWatch,
  STORE_CONFIG,
  type WatchBrand,
  type WatchProduct,
} from "@/lib/store-data";

export interface CartLine {
  cartItemId: number;
  productId: number;
  productUuid: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  qty: number;
  lineTotal: number;
}

interface StoreContextValue {
  products: WatchProduct[];
  brands: WatchBrand[];
  categories: IBackendCategory[];
  authUser: IAuthUser | null;
  isLoadingProducts: boolean;
  isLoadingBrands: boolean;
  isBackendError: boolean;
  isBackendConnected: boolean;
  cart: CartLine[];
  wishlist: string[];
  compare: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  finderOpen: boolean;
  toastMessage: string;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setFinderOpen: (open: boolean) => void;
  addToCart: (product: WatchProduct, qty?: number) => Promise<boolean>;
  updateCartQty: (cartItemId: number, qty: number) => void;
  removeFromCart: (cartItemId: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: WatchProduct) => void;
  toggleCompare: (productUuid: string) => void;
  clearCompare: () => void;
  refetchCatalog: () => void;
  showToast: (msg: string) => void;
  cartCount: number;
  totals: {
    subtotal: number;
    savings: number;
    shipping: number;
    total: number;
    gstIncluded: number;
    gstRate: number | null;
  };
}

const StoreContext = React.createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const router = useRouter();
  const {
    data: productsRes,
    isLoading: isLoadingProducts,
    isError: isProductsError,
    isSuccess: isProductsSuccess,
    refetch: refetchProducts,
  } = ProductQuery.useQueryGetAllProducts();

  const {
    data: brandsRes,
    isLoading: isLoadingBrands,
    isError: isBrandsError,
    refetch: refetchBrands,
  } = BrandQuery.useQueryGetBrands();

  const { data: categoriesRes, refetch: refetchCategories } =
    CategoryQuery.useQueryGetCategories();
  const { data: meRes } = AuthQuery.useQueryMe();
  const { data: cartRes } = CartQuery.useQueryGetCart();
  const { data: wishlistRes } = WishlistQuery.useQueryGetWishlist();

  const addCartMut = CartQuery.useMutationAddCartItem();
  const updateCartMut = CartQuery.useMutationUpdateCartItem();
  const removeCartMut = CartQuery.useMutationRemoveCartItem();
  const clearCartMut = CartQuery.useMutationClearCart();
  const addWishMut = WishlistQuery.useMutationAddWishlistItem();
  const removeWishMut = WishlistQuery.useMutationRemoveWishlistItem();

  const authUser = meRes?.data?.user ?? null;

  const rawBrands = React.useMemo(
    () => brandsRes?.data?.brands ?? [],
    [brandsRes]
  );
  const categories = React.useMemo(
    () => categoriesRes?.data?.categories ?? [],
    [categoriesRes]
  );

  const brandsById = React.useMemo(() => {
    const map = new Map<number, IBackendBrand>();
    rawBrands.forEach((b) => map.set(b.id, b));
    return map;
  }, [rawBrands]);

  const categoriesById = React.useMemo(() => {
    const map = new Map<number, IBackendCategory>();
    categories.forEach((c) => map.set(c.id, c));
    return map;
  }, [categories]);

  const brands = React.useMemo<WatchBrand[]>(
    () => rawBrands.map((b) => mapBackendBrand(b)),
    [rawBrands]
  );

  const products = React.useMemo<WatchProduct[]>(() => {
    const remoteList = productsRes?.data?.products ?? [];
    return remoteList.map((p) =>
      mapBackendProductToWatch(p, brandsById, categoriesById)
    );
  }, [productsRes, brandsById, categoriesById]);

  const cart = React.useMemo<CartLine[]>(() => {
    const items = cartRes?.data?.items ?? [];
    return items.map((item) => {
      const matched = products.find((p) => p.backendId === item.productId);
      const effectivePrice =
        item.product.discountPrice && item.product.discountPrice > 0
          ? item.product.discountPrice
          : item.product.price;
      const primaryImg = item.product.primaryImage;
      const resolvedImage =
        (typeof primaryImg === "string" ? primaryImg : primaryImg?.imageUrl) ||
        matched?.image ||
        "/assets/favicon.svg";
      return {
        cartItemId: item.id,
        productId: item.productId,
        productUuid: item.product.uuid,
        name: item.product.title,
        brand: matched?.brand ?? "Fazli Watch House",
        image: resolvedImage,
        price: effectivePrice,
        qty: item.quantity,
        lineTotal: item.lineTotal,
      };
    });
  }, [cartRes, products]);

  const wishlist = React.useMemo<string[]>(() => {
    const items = wishlistRes?.data?.items ?? [];
    return items.map((item) => item.product?.uuid || String(item.productId));
  }, [wishlistRes]);

  const [compare, setCompare] = React.useState<string[]>([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [finderOpen, setFinderOpen] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState("");

  const toastTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = React.useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(""), 3200);
  }, []);

  const addToCart = React.useCallback(
    async (watch: WatchProduct, qty = 1): Promise<boolean> => {
      if (!authUser) {
        setCartOpen(false);
        showToast("Please sign in to add watches to your bag.");
        router.push(AppRoutes.Login);
        return false;
      }
      if (watch.stock < 1) {
        showToast("This watch is currently sold out.");
        return false;
      }
      try {
        await addCartMut.mutateAsync({
          productId: watch.backendId,
          productUuid: watch.uuid,
          quantity: qty,
        });
        showToast(`Added ${watch.name} to your bag.`);
        return true;
      } catch (err) {
        showToast(
          (err as { message?: string })?.message || "Could not add to bag."
        );
        return false;
      }
    },
    [authUser, addCartMut, router, showToast]
  );

  const updateCartQty = React.useCallback(
    async (cartItemId: number, qty: number) => {
      if (!authUser) return;
      try {
        await updateCartMut.mutateAsync({
          id: cartItemId,
          quantity: Math.max(0, qty),
        });
      } catch (err) {
        showToast(
          (err as { message?: string })?.message || "Could not update quantity."
        );
      }
    },
    [authUser, updateCartMut, showToast]
  );

  const removeFromCart = React.useCallback(
    async (cartItemId: number) => {
      if (!authUser) return;
      try {
        await removeCartMut.mutateAsync(cartItemId);
        showToast("Removed from bag.");
      } catch (err) {
        showToast(
          (err as { message?: string })?.message || "Could not remove item."
        );
      }
    },
    [authUser, removeCartMut, showToast]
  );

  const clearCart = React.useCallback(async () => {
    if (!authUser) return;
    try {
      await clearCartMut.mutateAsync();
      showToast("Bag cleared.");
    } catch (err) {
      showToast(
        (err as { message?: string })?.message || "Could not clear bag."
      );
    }
  }, [authUser, clearCartMut, showToast]);

  const toggleWishlist = React.useCallback(
    async (watch: WatchProduct) => {
      if (!authUser) {
        showToast("Please sign in on Account to save watches.");
        return;
      }
      const isSaved =
        wishlist.includes(watch.uuid) || wishlist.includes(String(watch.backendId));
      try {
        if (isSaved) {
          await removeWishMut.mutateAsync(watch.backendId);
          showToast("Removed from saved watches.");
        } else {
          await addWishMut.mutateAsync({
            productId: watch.backendId,
            productUuid: watch.uuid,
          });
          showToast("Saved to your wishlist.");
        }
      } catch (err) {
        showToast(
          (err as { message?: string })?.message || "Could not update wishlist."
        );
      }
    },
    [authUser, wishlist, addWishMut, removeWishMut, showToast]
  );

  const toggleCompare = React.useCallback(
    (productUuid: string) => {
      setCompare((prev) => {
        if (prev.includes(productUuid)) {
          return prev.filter((x) => x !== productUuid);
        }
        if (prev.length >= 3) {
          showToast("You can compare up to 3 watches at once.");
          return prev;
        }
        return [...prev, productUuid];
      });
    },
    [showToast]
  );

  const clearCompare = React.useCallback(() => setCompare([]), []);

  const refetchCatalog = React.useCallback(() => {
    refetchProducts();
    refetchBrands();
    refetchCategories();
  }, [refetchProducts, refetchBrands, refetchCategories]);

  const cartCount = React.useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const totals = React.useMemo(() => {
    const subtotal =
      cartRes?.data?.summary?.subtotal ??
      cart.reduce((sum, item) => sum + item.lineTotal, 0);
    const savings = cartRes?.data?.summary?.savings ?? 0;
    const shipping =
      subtotal > 0 && subtotal < STORE_CONFIG.shippingThreshold
        ? STORE_CONFIG.shippingFee
        : 0;
    const total = subtotal + shipping;
    const gstIncluded =
      cartRes?.data?.summary?.gstIncluded ??
      cartRes?.data?.summary?.estimatedTax ??
      0;
    const gstRate = cartRes?.data?.summary?.gstRate ?? null;
    return { subtotal, savings, shipping, total, gstIncluded, gstRate };
  }, [cartRes, cart]);

  const value: StoreContextValue = {
    products,
    brands,
    categories,
    authUser,
    isLoadingProducts,
    isLoadingBrands,
    isBackendError: isProductsError || isBrandsError,
    isBackendConnected: isProductsSuccess,
    cart,
    wishlist,
    compare,
    cartOpen,
    searchOpen,
    finderOpen,
    toastMessage,
    setCartOpen,
    setSearchOpen,
    setFinderOpen,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    toggleCompare,
    clearCompare,
    refetchCatalog,
    showToast,
    cartCount,
    totals,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
