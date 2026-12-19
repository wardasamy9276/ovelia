
"use client";

import React from "react";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  Check,
  MapPin,
  Phone,
  User,
  CreditCard,
  Banknote,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

import type { CartEntry } from "./TechnologiesCatalog";

export interface OrderSummary {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: "cod" | "card";
  total: number;
  itemsCount: number;
}

interface TechnologiesCartProps {
  isArabic: boolean;
  isCartOpen: boolean;
  setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  cart: CartEntry[];
  updateQty: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  cartCount: number;
  cartSubtotal: number;
  checkoutStep: "bag" | "form" | "success";
  setCheckoutStep: React.Dispatch<
    React.SetStateAction<"bag" | "form" | "success">
  >;
  customerName: string;
  setCustomerName: React.Dispatch<React.SetStateAction<string>>;
  phone: string;
  setPhone: React.Dispatch<React.SetStateAction<string>>;
  address: string;
  setAddress: React.Dispatch<React.SetStateAction<string>>;
  paymentMethod: "cod" | "card";
  setPaymentMethod: React.Dispatch<React.SetStateAction<"cod" | "card">>;
  formError: string;
  setFormError: React.Dispatch<React.SetStateAction<string>>;
  lastOrder: OrderSummary | null;
  handleConfirmOrder: (e: React.FormEvent<HTMLFormElement>) => void;
  t: Record<string, any>;
}

export default function TechnologiesCart({
  isArabic,
  isCartOpen,
  setIsCartOpen,
  cart,
  updateQty,
  removeFromCart,
  cartSubtotal,
  checkoutStep,
  setCheckoutStep,
  customerName,
  setCustomerName,
  phone,
  setPhone,
  address,
  setAddress,
  paymentMethod,
  setPaymentMethod,
  formError,
  setFormError,
  lastOrder,
  handleConfirmOrder,
  t,
}: TechnologiesCartProps) {
  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={() => setIsCartOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-s border-emerald-500/20 bg-white shadow-2xl dark:bg-[#06110C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-emerald-900/10 px-6 py-4 dark:border-emerald-500/15">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />

            <h2 className="text-base font-black text-[#071A2F] dark:text-white">
              {checkoutStep === "form" ? t.checkoutTitle : t.bagTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label={t.close}
            className="rounded-full p-1.5 text-slate-500 transition hover:bg-emerald-500/15 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkoutStep === "success" && lastOrder ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-10 w-10" />
              </div>

              <h3 className="text-lg font-black text-[#071A2F] dark:text-white">
                {t.orderSuccessTitle}
              </h3>

              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                {t.orderSuccessDesc}
              </p>

              <div className="mt-6 w-full space-y-2.5 rounded-2xl border border-emerald-500/25 bg-[#F1F4F2] p-4 text-start text-xs dark:bg-[#040D09]">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.orderNumberLabel}
                  </span>

                  <span className="font-black text-emerald-700 dark:text-emerald-400">
                    {lastOrder.orderNumber}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.namePlaceholder}:
                  </span>

                  <span className="font-bold text-[#071A2F] dark:text-white">
                    {lastOrder.customerName}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.phonePlaceholder}:
                  </span>

                  <span className="font-bold text-[#071A2F] dark:text-white">
                    {lastOrder.phone}
                  </span>
                </div>

                <div className="flex justify-between border-t border-emerald-900/10 pt-2 dark:border-emerald-500/15">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.subtotal}:
                  </span>

                  <span className="font-black text-emerald-700 dark:text-emerald-400">
                    {lastOrder.total} {t.currency}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCheckoutStep("bag");
                  setIsCartOpen(false);
                }}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-3 h-10 w-10 text-slate-400" />

              <p className="max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t.emptyBag}
              </p>
            </div>
          ) : checkoutStep === "bag" ? (
            <div className="space-y-4">
              {cart.map(({ product, qty }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-[#F1F4F2] p-3.5 dark:border-emerald-500/15 dark:bg-[#071810]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="h-10 w-10 shrink-0 rounded-xl border border-black/15 dark:border-white/20"
                      style={{ backgroundColor: product.accent }}
                    />

                    <div className="min-w-0">
                      <h4 className="truncate text-xs font-bold text-[#071A2F] dark:text-white">
                        {isArabic ? product.nameAr : product.nameEn}
                      </h4>

                      <p className="mt-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        {product.price * qty} {t.currency}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-white px-2 py-1 text-xs font-bold dark:bg-[#040D09]">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        className="p-0.5 text-slate-600 hover:text-emerald-600 dark:text-slate-300"
                      >
                        <Minus className="h-3 w-3" />
                      </button>

                      <span className="min-w-4 text-center">{qty}</span>

                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        className="p-0.5 text-slate-600 hover:text-emerald-600 dark:text-slate-300"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label="Remove item"
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleConfirmOrder}
              className="space-y-4"
            >
              <button
                type="button"
                onClick={() => {
                  setFormError("");
                  setCheckoutStep("bag");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                {isArabic ? (
                  <ArrowRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowLeft className="h-3.5 w-3.5" />
                )}

                <span>{t.backToBag}</span>
              </button>

              {formError && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-300">
                  {formError}
                </div>
              )}

              <div className="relative">
                <User
                  className={`pointer-events-none absolute top-3.5 h-4 w-4 text-slate-400 ${
                    isArabic ? "right-3.5" : "left-3.5"
                  }`}
                />

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className={`w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-3 text-xs text-[#071A2F] outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white ${
                    isArabic ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                  }`}
                />
              </div>

              <div className="relative">
                <Phone
                  className={`pointer-events-none absolute top-3.5 h-4 w-4 text-slate-400 ${
                    isArabic ? "right-3.5" : "left-3.5"
                  }`}
                />

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className={`w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-3 text-xs text-[#071A2F] outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white ${
                    isArabic ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                  }`}
                />
              </div>

              <div className="relative">
                <MapPin
                  className={`pointer-events-none absolute top-3.5 h-4 w-4 text-slate-400 ${
                    isArabic ? "right-3.5" : "left-3.5"
                  }`}
                />

                <textarea
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.addressPlaceholder}
                  className={`w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-3 text-xs text-[#071A2F] outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white ${
                    isArabic ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cod")}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                    paymentMethod === "cod"
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                      : "border-emerald-900/15 bg-[#F1F4F2] text-slate-600 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-slate-300"
                  }`}
                >
                  <Banknote className="h-4 w-4" />
                  <span>{t.codLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                    paymentMethod === "card"
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                      : "border-emerald-900/15 bg-[#F1F4F2] text-slate-600 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-slate-300"
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  <span>{t.cardLabel}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && checkoutStep !== "success" && (
          <div className="border-t border-emerald-900/10 bg-[#F1F4F2]/70 p-6 dark:border-emerald-500/15 dark:bg-[#040D09]">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {t.subtotal}
              </span>

              <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
                {cartSubtotal} {t.currency}
              </span>
            </div>

            {checkoutStep === "bag" ? (
              <button
                type="button"
                onClick={() => setCheckoutStep("form")}
                className="w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
              >
                {t.continueToCheckout}
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
              >
                <Check className="h-4 w-4" />
                <span>{t.confirmOrder}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
