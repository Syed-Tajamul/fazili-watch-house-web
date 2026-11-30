"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

import { ProductQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import ProductCard from "@/components/cards/ProductCard";
import { Container, Div, Eyebrow, Flex, Img } from "@/components/general/BaseComponents";
import Input from "@/components/Inputs/Input";
import {
  formatMoney,
  mapBackendProductToWatch,
  STORE_CONFIG,
} from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";

import ProductSpecs from "./ProductSpecs";
import ProductReviews from "./ProductReviews";

export interface ProductDetailsProps {
  productUuid: string;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productUuid,
}) => {
  const {
    products,
    brands,
    wishlist,
    compare,
    authUser,
    addToCart,
    setCartOpen,
    toggleWishlist,
    toggleCompare,
    showToast,
  } = useStore();

  const {
    data: productRes,
    isLoading,
    isError,
  } = ProductQuery.useQueryGetProduct({ uuid: productUuid });

  const product = React.useMemo(() => {
    const raw = productRes?.data?.product;
    if (raw) {
      const watch = mapBackendProductToWatch(raw);
      const matchedBrand = brands.find((b) => b.backendId === raw.brandId);
      if (matchedBrand) watch.brand = matchedBrand.name;
      return watch;
    }
    return products.find((p) => p.uuid === productUuid);
  }, [productRes, brands, products, productUuid]);

  const [selectedImage, setSelectedImage] = React.useState<string>("");
  const [pincode, setPincode] = React.useState("");
  const [pinStatus, setPinStatus] = React.useState("");

  if (isLoading && !product) {
    return (
      <Container className="py-16">
        <div className="h-[480px] rounded-[4px] bg-surface-photo animate-pulse" />
      </Container>
    );
  }

  if (isError || !product) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-3xl font-bold text-ink">Watch not found.</h1>
        <p className="text-xs text-olive my-4">
          We couldn&apos;t find the timepiece you&apos;re looking for.
        </p>
        <Link href={AppRoutes.Shop}>
          <Button>Explore all watches ↗</Button>
        </Link>
      </Container>
    );
  }

  const activeImage = selectedImage || product.image;
  const brandObj = brands.find(
    (b) => b.backendId === product.brandId || b.name === product.brand
  );
  const isSaved =
    wishlist.includes(product.uuid) ||
    wishlist.includes(String(product.backendId));
  const isComparing = compare.includes(product.uuid);
  const hasDiscount = product.mrp > product.price;
  const gstAmount = Math.round(
    (product.price * STORE_CONFIG.gstRate) / (100 + STORE_CONFIG.gstRate)
  );

  const similar = products
    .filter((p) => p.brand === product.brand && p.uuid !== product.uuid)
    .slice(0, 4);

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setPinStatus("Enter a valid 6-digit Indian PIN code.");
      return;
    }
    setPinStatus(`Delivery available to ${cleaned} in 3–5 business days.`);
  };

  return (
    <Container className="pb-16">
      <div className="flex gap-2.5 text-[11px] text-olive py-6 flex-wrap">
        <Link href={AppRoutes.Home} className="hover:underline">
          Home
        </Link>
        <span>/</span>
        {brandObj && (
          <>
            <Link
              href={buildRoute(AppRoutes.Brand, { id: brandObj.uuid })}
              className="hover:underline"
            >
              {product.brand}
            </Link>
            <span>/</span>
          </>
        )}
        <span>{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 lg:gap-16 pb-14">
        <Div>
          <div className="bg-surface-photo rounded-[4px] min-h-[360px] md:min-h-[520px] relative flex items-center justify-center p-8">
            <Img
              src={activeImage}
              alt={`${product.brand} ${product.name}`}
              className="w-full max-h-[420px] object-contain mix-blend-multiply"
            />
            <span className="absolute bottom-5 left-5 font-mono text-[10px] text-olive">
              REF · {product.model}
            </span>
          </div>

          {product.images.length > 1 && (
            <Flex className="gap-3 mt-3">
              {product.images.map((imgSrc) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setSelectedImage(imgSrc)}
                  className={`w-16 h-16 bg-surface-photo rounded p-2 border cursor-pointer ${
                    activeImage === imgSrc
                      ? "border-ink"
                      : "border-border-cream"
                  }`}
                >
                  <Img
                    src={imgSrc}
                    alt=""
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </button>
              ))}
            </Flex>
          )}
        </Div>

        <Div className="pt-2">
          <Eyebrow>{product.brand} · THE FAZLI EDIT</Eyebrow>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-ink">
            {product.name}
          </h1>
          <p className="text-xs text-olive mt-3">Model {product.model}</p>

          <Flex className="gap-3 mt-5 text-2xl font-bold text-ink">
            <span>{formatMoney(product.price)}</span>
            {hasDiscount && (
              <>
                <del className="text-sm font-normal text-olive">
                  {formatMoney(product.mrp)}
                </del>
                <span className="text-xs font-medium text-olive-dark">
                  {Math.round((1 - product.price / product.mrp) * 100)}% off
                </span>
              </>
            )}
          </Flex>
          <p className="text-[11px] text-olive mt-1">
            Includes {STORE_CONFIG.gstRate}% GST (approx. {formatMoney(gstAmount)})
          </p>

          <p className="text-xs text-olive leading-[1.8] my-5">
            {product.description}
          </p>

          <div className="flex items-center gap-2 text-[11px] text-[#596d3a] my-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7a9c3f]" />
            <span>
              {product.stock > 0
                ? `In stock (${product.stock} ready)`
                : "Currently sold out"}
            </span>
          </div>

          <Flex className="gap-3 my-6 flex-wrap">
            <Button
              className="flex-1"
              disabled={product.stock < 1}
              onClick={() => {
                addToCart(product, 1);
                setCartOpen(true);
              }}
            >
              Add to bag ↗
            </Button>
            <Button
              variant={isSaved ? "lime" : "outline"}
              onClick={() => toggleWishlist(product)}
            >
              <Icon
                icon={isSaved ? "mdi:heart" : "mdi:heart-outline"}
                width={17}
                height={17}
              />
              {isSaved ? "Saved" : "Save"}
            </Button>
            <Button
              variant={isComparing ? "primary" : "outline"}
              onClick={() => toggleCompare(product.uuid)}
            >
              {isComparing ? "✓ Comparing" : "+ Compare"}
            </Button>
          </Flex>

          <div className="flex gap-5 text-[10px] text-olive border-t border-border-cream py-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5">
              <Icon icon="lucide:truck" width={15} height={15} />
              Free shipping above {formatMoney(STORE_CONFIG.shippingThreshold)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon icon="lucide:shield-check" width={15} height={15} />
              Authentic brand watch
            </span>
          </div>

          <form onSubmit={handlePinCheck} className="mt-2">
            <div className="flex gap-2 items-start">
              <Input
                placeholder="Enter 6-digit PIN code"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="mb-0"
              />
              <Button
                type="submit"
                variant="outline"
                size="small"
                className="h-[42px]"
              >
                Check
              </Button>
            </div>
            {pinStatus && (
              <p className="text-[11px] text-olive-dark mt-1">{pinStatus}</p>
            )}
          </form>

          <ProductSpecs product={product} />
        </Div>
      </div>

      {similar.length > 0 && (
        <section className="border-t border-border-cream pt-12">
          <Eyebrow>MORE FROM {product.brand.toUpperCase()}</Eyebrow>
          <h2 className="text-2xl font-bold text-ink mb-6">
            You might also like
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {similar.map((item, idx) => (
              <ProductCard key={item.uuid} product={item} index={idx} />
            ))}
          </div>
        </section>
      )}

      <ProductReviews
        product={product}
        authUser={authUser}
        showToast={showToast}
      />
    </Container>
  );
};

export default ProductDetails;
