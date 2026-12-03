"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

import { ProductQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import ProductCard from "@/components/cards/ProductCard";
import { Container, Div, Eyebrow, Flex, Img } from "@/components/general/BaseComponents";
import {
  formatMoney,
  mapBackendProductToWatch,
} from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";

import ProductLightboxModal from "./ProductLightboxModal";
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
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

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
  const galleryImages =
    product.images.length > 0 ? product.images : [product.image];
  const activeImageIndex = Math.max(0, galleryImages.indexOf(activeImage));
  const brandObj = brands.find(
    (b) => b.backendId === product.brandId || b.name === product.brand
  );
  const isSaved =
    wishlist.includes(product.uuid) ||
    wishlist.includes(String(product.backendId));
  const isComparing = compare.includes(product.uuid);
  const hasDiscount = product.mrp > product.price;

  const similar = products
    .filter((p) => p.brand === product.brand && p.uuid !== product.uuid)
    .slice(0, 4);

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
          <div
            role="button"
            tabIndex={0}
            aria-label="Open closer look gallery"
            onClick={() => setLightboxOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightboxOpen(true);
              }
            }}
            className="bg-surface-photo rounded-[4px] min-h-[360px] md:min-h-[520px] relative flex items-center justify-center p-8 cursor-zoom-in group"
          >
            <Img
              src={activeImage}
              alt={`${product.brand} ${product.name}`}
              className="w-full max-h-[420px] object-contain mix-blend-multiply"
            />
            <span className="absolute bottom-5 left-5 font-mono text-[10px] text-olive">
              REF · {product.model}
            </span>
            <span className="absolute bottom-4 right-4 bg-cream/95 border border-border-subtle group-hover:border-ink px-3 py-1.5 rounded-[3px] text-[11px] font-medium text-ink shadow-xs transition-colors">
              Click or tap for a closer look ↗
            </span>
          </div>

          <p className="text-[11px] text-olive mt-2.5">The details, up close.</p>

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
          <p className="text-[11px] text-olive mt-1.5">
            {product.gstRate > 0
              ? `Includes ${product.gstRate}% GST (approx. ${formatMoney(product.gstAmount)})`
              : "Tax included in price"}
            {" · "}
            {product.stock > 0
              ? `Listed as in stock (${product.stock} ready)`
              : "Currently sold out"}
          </p>

          <p className="text-sm text-olive leading-[1.7] my-6">
            {product.description}
          </p>

          <div className="space-y-3 my-6">
            <div>
              <Button
                variant={isSaved ? "lime" : "outline"}
                className="font-semibold"
                onClick={() => toggleWishlist(product)}
              >
                <span>{isSaved ? "Saved" : "Save this watch"}</span>
                <Icon
                  icon={isSaved ? "mdi:heart" : "mdi:heart-outline"}
                  width={15}
                  height={15}
                />
              </Button>
            </div>

            <Button
              width="full"
              variant="outline"
              className={
                isComparing
                  ? "bg-[#dde8cb] border-olive-dark text-ink font-medium hover:bg-[#d3e2bc]"
                  : "bg-[#edf3e2] border-[#96ab6b] text-[#4f5f35] font-medium hover:bg-[#e3ecd4]"
              }
              onClick={() => toggleCompare(product.uuid)}
            >
              {isComparing ? "✓ Comparing" : "+ Compare"}
            </Button>

            <div>
              <Button
                variant="lime"
                disabled={product.stock < 1}
                onClick={async () => {
                  const added = await addToCart(product, 1);
                  if (added) setCartOpen(true);
                }}
              >
                {product.stock < 1 ? "Out of stock" : "Add to bag +"}
              </Button>
            </div>
          </div>

          <ProductSpecs
            product={product}
            brandHref={
              brandObj
                ? buildRoute(AppRoutes.Brand, { id: brandObj.uuid })
                : AppRoutes.Shop
            }
          />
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

      <ProductLightboxModal
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
        images={galleryImages}
        initialIndex={activeImageIndex}
        altTitle={`${product.brand} ${product.name}`}
      />
    </Container>
  );
};

export default ProductDetails;
