"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  AddressQuery,
  CheckoutQuery,
  OrderQuery,
  PaymentQuery,
} from "@/apiService";
import type { IOrder } from "@/apiService/order/orderTypes";
import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { loadRazorpayScript } from "@/lib/razorpay";
import { formatMoney } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";

import AddressSelector from "./AddressSelector";
import OrderSummary from "./OrderSummary";

type CheckoutStage =
  | "review"
  | "validating"
  | "creating_order"
  | "initiating_payment"
  | "awaiting_gateway"
  | "verifying_payment"
  | "payment_failed";

function extractErrorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === "object" && "message" in err) {
    const msg = (err as { message?: unknown }).message;
    if (typeof msg === "string" && msg.trim()) return msg;
  }
  return fallback;
}

export const Checkout: React.FC = () => {
  const router = useRouter();
  const { cart, authUser, showToast } = useStore();

  const { data: addressesRes, isLoading: isLoadingAddresses } =
    AddressQuery.useQueryGetAddresses();
  const createAddressMut = AddressQuery.useMutationCreateAddress();
  const validateCheckoutMut = CheckoutQuery.useMutationCheckoutValidate();
  const placeOrderMut = OrderQuery.useMutationPlaceOrder();
  const createPaymentMut = PaymentQuery.useMutationCreatePayment();
  const verifyPaymentMut = PaymentQuery.useMutationVerifyPayment();

  const addresses = React.useMemo(
    () => addressesRes?.data?.addresses ?? [],
    [addressesRes]
  );

  const [selectedAddressId, setSelectedAddressId] = React.useState<number | null>(
    null
  );
  const [appliedCoupon, setAppliedCoupon] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [stage, setStage] = React.useState<CheckoutStage>("review");
  const [createdOrder, setCreatedOrder] = React.useState<IOrder | null>(null);
  const [checkoutError, setCheckoutError] = React.useState<string | null>(null);

  const inFlightRef = React.useRef(false);

  // Derive the active address from user selection, falling back to default/first address
  const selectedAddress = React.useMemo(() => {
    if (addresses.length === 0) return null;
    if (selectedAddressId !== null) {
      const match = addresses.find((addr) => addr.id === selectedAddressId);
      if (match) return match;
    }
    return addresses.find((addr) => addr.isDefault) ?? addresses[0];
  }, [addresses, selectedAddressId]);

  const {
    data: previewRes,
    isLoading: isLoadingPreview,
    isFetching: isFetchingPreview,
    error: previewQueryError,
  } = CheckoutQuery.useQueryCheckoutPreview(
    {
      addressId: selectedAddress?.id,
      couponCode: appliedCoupon || undefined,
    },
    Boolean(authUser && cart.length > 0 && !createdOrder)
  );

  const preview = previewRes?.data ?? null;
  const previewError = previewQueryError
    ? extractErrorMessage(previewQueryError, "Unable to calculate order summary.")
    : null;

  if (!authUser) {
    return (
      <Container className="py-16 text-center">
        <h1 className="text-4xl font-bold text-ink">Sign in to check out.</h1>
        <p className="text-sm text-olive my-4">
          Sign in with your account to use your saved bag and delivery addresses.
        </p>
        <Link href={AppRoutes.Account}>
          <Button variant="lime">Sign in ↗</Button>
        </Link>
      </Container>
    );
  }

  if (cart.length === 0 && !createdOrder) {
    return (
      <Container className="py-16 text-center">
        <h1 className="text-4xl font-bold text-ink">Your bag is empty.</h1>
        <p className="text-sm text-olive my-4">
          Add a watch before heading to checkout.
        </p>
        <Link href={AppRoutes.Shop}>
          <Button>Explore all watches ↗</Button>
        </Link>
      </Container>
    );
  }

  const handleSaveAddress = async (addressData: {
    fullName: string;
    phone: string;
    addressLine1: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  }): Promise<boolean> => {
    try {
      const res = await createAddressMut.mutateAsync({
        ...addressData,
        isDefault: addresses.length === 0,
      });
      if (res.data?.address?.id) {
        setSelectedAddressId(res.data.address.id);
      }
      showToast("Delivery address saved.");
      return true;
    } catch (err) {
      showToast(extractErrorMessage(err, "Could not save address."));
      return false;
    }
  };

  const openRazorpayForOrder = async (order: IOrder) => {
    setStage("initiating_payment");
    setCheckoutError(null);

    const idempotencyKey = `pay_${order.uuid || order.id}`;
    const paymentRes = await createPaymentMut.mutateAsync({
      orderId: order.id,
      idempotencyKey,
    });

    const { razorpay } = paymentRes.data;
    const sdkLoaded = await loadRazorpayScript();

    if (!sdkLoaded || !window.Razorpay) {
      throw new Error(
        "Could not load Razorpay Checkout. Please check your internet connection and retry."
      );
    }

    setStage("awaiting_gateway");

    const rzp = new window.Razorpay({
      key: razorpay.keyId,
      amount: razorpay.amount,
      currency: razorpay.currency,
      name: "Fazli Watch House",
      description: `Order ${order.orderNumber}`,
      order_id: razorpay.orderId,
      prefill: {
        name:
          order.shippingFullName ||
          `${authUser.firstName} ${authUser.lastName}`.trim(),
        email: authUser.email,
        contact: order.shippingPhone || authUser.phone || undefined,
      },
      notes: {
        orderId: String(order.id),
        orderNumber: order.orderNumber,
      },
      theme: {
        color: "#1c1f13",
      },
      modal: {
        ondismiss: () => {
          inFlightRef.current = false;
          setStage("payment_failed");
          setCheckoutError(
            "Payment window was closed before completion. Your order is saved—click Retry Payment to complete your purchase."
          );
        },
      },
      handler: async (response) => {
        try {
          setStage("verifying_payment");
          setCheckoutError(null);

          await verifyPaymentMut.mutateAsync({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          showToast("Payment verified! Order confirmed.");
          inFlightRef.current = false;
          router.push(
            buildRoute(AppRoutes.Order, { id: order.uuid || order.id })
          );
        } catch (err) {
          inFlightRef.current = false;
          setStage("payment_failed");
          const msg = extractErrorMessage(
            err,
            "Payment verification failed. Please retry or check your order status."
          );
          setCheckoutError(msg);
          showToast(msg);
        }
      },
    });

    rzp.on("payment.failed", (resp) => {
      inFlightRef.current = false;
      setStage("payment_failed");
      const msg =
        resp?.error?.description ||
        "Payment failed at gateway. Please retry with another method.";
      setCheckoutError(msg);
      showToast(msg);
    });

    rzp.open();
  };

  const handlePlaceOrderAndPay = async () => {
    if (inFlightRef.current) return;

    // If an order was already created in this session, retry payment without creating a duplicate order
    if (createdOrder) {
      inFlightRef.current = true;
      try {
        await openRazorpayForOrder(createdOrder);
      } catch (err) {
        inFlightRef.current = false;
        setStage("payment_failed");
        const msg = extractErrorMessage(err, "Could not initiate payment.");
        setCheckoutError(msg);
        showToast(msg);
      }
      return;
    }

    if (cart.length === 0) {
      setCheckoutError("Your bag is empty.");
      return;
    }

    if (!selectedAddress) {
      setCheckoutError("Please select or add a delivery address to continue.");
      showToast("Please select a delivery address.");
      return;
    }

    inFlightRef.current = true;
    setCheckoutError(null);

    try {
      setStage("validating");
      const validation = await validateCheckoutMut.mutateAsync({
        addressId: selectedAddress.id,
        couponCode: appliedCoupon || undefined,
      });

      if (!validation.data.is_valid) {
        const msg =
          validation.data.errors?.join(" ") ||
          "Checkout validation failed. Please review your bag and address.";
        setCheckoutError(msg);
        setStage("review");
        inFlightRef.current = false;
        return;
      }

      setStage("creating_order");
      const orderRes = await placeOrderMut.mutateAsync({
        addressId: selectedAddress.id,
        paymentMethod: "razorpay",
        couponCode: appliedCoupon || undefined,
        notes: notes.trim() || undefined,
      });

      const newOrder = orderRes.data.order;
      setCreatedOrder(newOrder);

      await openRazorpayForOrder(newOrder);
    } catch (err) {
      inFlightRef.current = false;
      setStage(createdOrder ? "payment_failed" : "review");
      const msg = extractErrorMessage(
        err,
        "Unable to complete checkout. Please try again."
      );
      setCheckoutError(msg);
      showToast(msg);
    }
  };

  const isBusy =
    stage === "validating" ||
    stage === "creating_order" ||
    stage === "initiating_payment" ||
    stage === "awaiting_gateway" ||
    stage === "verifying_payment";

  const buttonLabel = (() => {
    switch (stage) {
      case "validating":
        return "Validating order...";
      case "creating_order":
        return "Creating order...";
      case "initiating_payment":
        return "Preparing Razorpay...";
      case "awaiting_gateway":
        return "Complete payment in Razorpay...";
      case "verifying_payment":
        return "Verifying payment...";
      case "payment_failed":
        return "Retry Payment ↗";
      default:
        return "Place Order & Pay ↗";
    }
  })();

  const payableAmount = createdOrder
    ? createdOrder.totalAmount
    : (preview?.total ?? 0);

  return (
    <Container className="pb-16">
      <div className="flex gap-2.5 text-[11px] text-olive py-6">
        <Link href={AppRoutes.Home} className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href={AppRoutes.Cart} className="hover:underline">
          Bag
        </Link>
        <span>/</span>
        <span>Checkout</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12">
        <Div>
          <Eyebrow>CHECKOUT</Eyebrow>
          <h1 className="text-4xl font-bold tracking-tight text-ink mb-4">
            {createdOrder ? "Complete your payment." : "Delivery address."}
          </h1>

          {createdOrder ? (
            <div className="bg-white border border-border-cream rounded-[4px] p-6 mb-5 space-y-3">
              <Flex className="justify-between flex-wrap gap-2">
                <div>
                  <div className="text-[11px] font-mono uppercase text-olive">
                    Order Created
                  </div>
                  <div className="text-lg font-bold text-ink">
                    {createdOrder.orderNumber}
                  </div>
                </div>
                <Label variant="warning">Payment Pending</Label>
              </Flex>
              <div className="text-xs text-olive">
                Delivering to{" "}
                <strong className="text-ink">
                  {createdOrder.shippingFullName}
                </strong>{" "}
                · {createdOrder.shippingPhone}
                <p className="mt-0.5">{createdOrder.shippingAddress}</p>
              </div>
            </div>
          ) : (
            <>
              {isLoadingAddresses ? (
                <div className="bg-white border border-border-cream rounded-[4px] p-6 mb-5 text-xs text-olive">
                  Loading saved addresses...
                </div>
              ) : (
                <AddressSelector
                  addresses={addresses}
                  selectedAddressId={selectedAddressId}
                  setSelectedAddressId={setSelectedAddressId}
                  onSaveAddress={handleSaveAddress}
                  isSaving={createAddressMut.isPending}
                  disabled={isBusy}
                />
              )}

              <div className="bg-white border border-border-cream rounded-[4px] p-6 mt-5">
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-semibold text-ink mb-2"
                >
                  Delivery notes (optional)
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  maxLength={500}
                  disabled={isBusy}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any delivery instructions or gift message..."
                  className="w-full rounded-[3px] border border-border-strong bg-white px-3 py-2 text-xs text-ink placeholder:text-olive focus:outline-none focus:border-ink"
                />
              </div>
            </>
          )}

          {checkoutError && (
            <div className="bg-status-error-bg border border-border-cream rounded-[4px] p-4 mt-5 text-xs text-status-error-text">
              <strong>Attention:</strong> {checkoutError}
            </div>
          )}

          <div className="bg-white border border-border-cream rounded-[4px] p-6 mt-5">
            <Flex className="justify-between items-center flex-wrap gap-3 mb-4">
              <div>
                <div className="text-xs font-bold text-ink">
                  Online Payment via Razorpay
                </div>
                <div className="text-[11px] text-olive">
                  Supports UPI, Cards, Netbanking &amp; Wallets.
                </div>
              </div>
              {payableAmount > 0 && (
                <div className="text-base font-bold text-ink">
                  {formatMoney(payableAmount)}
                </div>
              )}
            </Flex>

            <Button
              type="button"
              variant="lime"
              width="full"
              loading={isBusy}
              disabled={
                isBusy ||
                (!createdOrder &&
                  (!selectedAddress ||
                    isLoadingPreview ||
                    isFetchingPreview ||
                    Boolean(previewError)))
              }
              onClick={handlePlaceOrderAndPay}
            >
              {buttonLabel}
            </Button>
          </div>
        </Div>

        <OrderSummary
          cart={cart}
          preview={preview}
          createdOrder={createdOrder}
          isLoadingPreview={isLoadingPreview || isFetchingPreview}
          previewError={previewError}
          appliedCoupon={appliedCoupon}
          onApplyCoupon={(code) => {
            setCheckoutError(null);
            setAppliedCoupon(code);
          }}
          onRemoveCoupon={() => {
            setCheckoutError(null);
            setAppliedCoupon("");
          }}
          couponDisabled={isBusy || Boolean(createdOrder)}
        />
      </div>
    </Container>
  );
};

export default Checkout;
