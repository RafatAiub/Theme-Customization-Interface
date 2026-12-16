"use client";

import React, { useMemo, useState } from "react";
import { CheckIcon, SearchIcon } from "@/components/ui/Icons";
import { MOCK_PRODUCTS } from "@/data/mockProducts";

interface ProductSelectorFieldProps {
  selectedIds: string[];
  displayLimit: number;
  onChange: (nextIds: string[]) => void;
}

export function ProductSelectorField({
  selectedIds,
  displayLimit,
  onChange,
}: ProductSelectorFieldProps) {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  const toggleProduct = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((item) => item !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1">
          <SearchIcon
            size={14}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter catalog..."
            className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
          />
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => onChange(MOCK_PRODUCTS.map((p) => p.id))}
            className="rounded-lg px-2 py-1 text-indigo-600 hover:bg-indigo-50"
          >
            All
          </button>
          <button
            type="button"
            onClick={() => onChange([])}
            className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg bg-slate-100/80 px-2.5 py-1.5 text-[11px] text-slate-600">
        <span>
          <strong>{selectedIds.length}</strong> selected from{" "}
          {MOCK_PRODUCTS.length} products
        </span>
        <span>
          Showing up to <strong>{displayLimit}</strong>
        </span>
      </div>

      <div className="studio-scroll max-h-64 space-y-1.5 overflow-y-auto pr-1">
        {filteredProducts.map((product) => {
          const selectionIndex = selectedIds.indexOf(product.id);
          const isSelected = selectionIndex !== -1;
          const isVisibleInGrid = isSelected && selectionIndex < displayLimit;

          return (
            <button
              key={product.id}
              type="button"
              onClick={() => toggleProduct(product.id)}
              className={`flex w-full items-center gap-2.5 rounded-xl border p-2 text-left transition-all ${
                isSelected
                  ? "border-indigo-300 bg-indigo-50/50 shadow-2xs"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
              }`}
            >
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-xs font-semibold text-slate-800">
                    {product.name}
                  </span>
                  {isSelected && !isVisibleInGrid && (
                    <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-800">
                      Queued
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <span>{product.category}</span>
                  <span>•</span>
                  <span className="font-medium text-slate-700">
                    ${product.price}
                  </span>
                </div>
              </div>

              <div
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300 bg-white"
                }`}
              >
                {isSelected && <CheckIcon size={12} />}
              </div>
            </button>
          );
        })}

        {filteredProducts.length === 0 && (
          <p className="py-6 text-center text-xs text-slate-400">
            No products match &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
