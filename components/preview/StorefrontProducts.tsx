"use client";

import React from "react";
import { PlusIcon, ShoppingBagIcon } from "@/components/ui/Icons";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import type { FeaturedProductsSettings, Product } from "@/types/theme";

interface StorefrontProductsProps {
  featuredProducts: FeaturedProductsSettings;
  isMobile: boolean;
  onAddToBag: (product: Product) => void;
  onEditSection: () => void;
}

export function StorefrontProducts({
  featuredProducts,
  isMobile,
  onAddToBag,
  onEditSection,
}: StorefrontProductsProps) {
  const selectedProducts = featuredProducts.selectedProductIds
    .map((id) => MOCK_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, Math.max(1, featuredProducts.productCount));

  const gridColsClass = isMobile
    ? "grid-cols-1 gap-4"
    : selectedProducts.length <= 2
      ? "grid-cols-2 gap-6"
      : selectedProducts.length === 3
        ? "grid-cols-3 gap-6"
        : "grid-cols-2 lg:grid-cols-4 gap-5";

  return (
    <section
      id="featured-products"
      aria-label="Featured products"
      className={`group/section relative bg-white ${
        isMobile ? "px-4 py-10" : "px-6 py-16"
      }`}
    >
      <button
        type="button"
        onClick={onEditSection}
        className="pointer-events-none absolute right-3 top-3 z-20 rounded-md bg-slate-900/85 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover/section:pointer-events-auto group-hover/section:opacity-100"
      >
        Edit Products
      </button>

      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span
              className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: "var(--store-primary-soft)",
                color: "var(--store-primary)",
              }}
            >
              Curated Selection
            </span>
            <h2
              className={`mt-2 font-bold tracking-tight text-slate-900 ${
                isMobile ? "text-xl" : "text-2xl sm:text-3xl"
              }`}
            >
              {featuredProducts.heading || "Featured Products"}
            </h2>
          </div>

          <span className="text-xs font-medium text-slate-500">
            Showing {selectedProducts.length}{" "}
            {selectedProducts.length === 1 ? "item" : "items"}
          </span>
        </div>

        {selectedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-14 text-center">
            <div
              className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--store-primary-soft)",
                color: "var(--store-primary)",
              }}
            >
              <ShoppingBagIcon size={20} />
            </div>
            <p className="text-sm font-semibold text-slate-800">
              No products selected yet
            </p>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              Choose items in the Featured Products tab to populate your
              storefront grid.
            </p>
          </div>
        ) : (
          <div className={`grid ${gridColsClass}`}>
            {selectedProducts.map((product) => (
              <article
                key={product.id}
                className="group/card flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                  />
                  {product.badge && (
                    <span
                      className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-xs"
                      style={{
                        backgroundColor: "var(--store-secondary)",
                        color: "var(--store-secondary-contrast)",
                      }}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-400">
                      <span className="uppercase tracking-wider">
                        {product.category}
                      </span>
                      <span>★ {product.rating.toFixed(1)}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-slate-900">
                      {product.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-bold text-slate-900">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-slate-400 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToBag(product)}
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 active:scale-95"
                      style={{
                        backgroundColor: "var(--store-primary)",
                        color: "var(--store-primary-contrast)",
                      }}
                    >
                      <PlusIcon size={12} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
