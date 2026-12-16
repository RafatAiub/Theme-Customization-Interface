"use client";

import React from "react";
import { ColorField } from "@/components/form/ColorField";
import { ImageUploadField } from "@/components/form/ImageUploadField";
import { NavItemsField } from "@/components/form/NavItemsField";
import { ProductSelectorField } from "@/components/form/ProductSelectorField";
import { SocialLinksField } from "@/components/form/SocialLinksField";
import type {
  BaseFormField,
  NavItem,
  SectionFormSchema,
  SocialLink,
} from "@/types/theme";

interface DynamicFormRendererProps {
  schema: SectionFormSchema;
  values: Record<string, unknown>;
  onChange: (key: string, value: unknown) => void;
}

/**
 * Reusable schema-driven form renderer.
 * Maps declarative field definitions uniformly to controlled inputs & rich field widgets.
 */
export function DynamicFormRenderer({
  schema,
  values,
  onChange,
}: DynamicFormRendererProps) {
  const visibleFields = schema.fields.filter((field) =>
    field.visibleWhen ? field.visibleWhen(values) : true
  );

  return (
    <div className="space-y-5">
      <div className="border-b border-slate-100 pb-3">
        <h2 className="text-sm font-semibold text-slate-900">{schema.title}</h2>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
          {schema.subtitle}
        </p>
      </div>

      <div className="space-y-5">
        {visibleFields.map((field) => (
          <FieldWrapper
            key={field.key}
            field={field}
            value={values[field.key]}
            allValues={values}
            onChange={(nextValue) => onChange(field.key, nextValue)}
          />
        ))}
      </div>
    </div>
  );
}

interface FieldWrapperProps {
  field: BaseFormField;
  value: unknown;
  allValues: Record<string, unknown>;
  onChange: (nextValue: unknown) => void;
}

function FieldWrapper({
  field,
  value,
  allValues,
  onChange,
}: FieldWrapperProps) {
  const inputId = `field-${field.key}`;

  return (
    <div className="space-y-1.5">
      {field.type !== "toggle" && (
        <div className="flex items-center justify-between">
          <label
            htmlFor={inputId}
            className="text-xs font-semibold tracking-tight text-slate-700"
          >
            {field.label}
          </label>
          {field.type === "number" && (
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-700">
              {Number(value ?? field.min ?? 1)}
            </span>
          )}
        </div>
      )}

      {renderFieldControl(inputId, field, value, allValues, onChange)}

      {field.description && (
        <p className="text-[11px] leading-relaxed text-slate-400">
          {field.description}
        </p>
      )}
    </div>
  );
}

function renderFieldControl(
  inputId: string,
  field: BaseFormField,
  value: unknown,
  allValues: Record<string, unknown>,
  onChange: (nextValue: unknown) => void
) {
  switch (field.type) {
    case "text":
    case "url":
      return (
        <input
          id={inputId}
          type={field.type}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className={`w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-2xs transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15 ${
            field.type === "url" ? "font-mono text-xs" : ""
          }`}
        />
      );

    case "textarea":
      return (
        <textarea
          id={inputId}
          rows={field.rows ?? 3}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 shadow-2xs transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
        />
      );

    case "color":
      return (
        <ColorField
          id={inputId}
          value={typeof value === "string" ? value : "#4f46e5"}
          swatches={field.swatches}
          onChange={(hex) => onChange(hex)}
        />
      );

    case "select":
      return (
        <div className="space-y-1.5">
          {(field.options ?? []).map((opt) => {
            const active = value === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange(opt.value)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${
                  active
                    ? "border-indigo-400 bg-indigo-50/60 ring-2 ring-indigo-500/15"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                }`}
              >
                <div className="min-w-0 pr-2">
                  <div
                    className="text-sm font-semibold text-slate-900"
                    style={
                      opt.previewFontVar
                        ? { fontFamily: opt.previewFontVar }
                        : undefined
                    }
                  >
                    {opt.label}
                  </div>
                  {opt.description && (
                    <div className="truncate text-[11px] text-slate-500">
                      {opt.description}
                    </div>
                  )}
                </div>
                <span
                  className={`h-4 w-4 shrink-0 rounded-full border-2 transition-colors ${
                    active
                      ? "border-indigo-600 bg-indigo-600 shadow-[inset_0_0_0_3px_white]"
                      : "border-slate-300 bg-white"
                  }`}
                />
              </button>
            );
          })}
        </div>
      );

    case "toggle": {
      const checked = Boolean(value);
      return (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3">
          <div>
            <div className="text-xs font-semibold text-slate-800">
              {field.label}
            </div>
            {field.toggleLabel && (
              <div className="text-[11px] text-slate-500">
                {field.toggleLabel}
              </div>
            )}
          </div>
          <button
            id={inputId}
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
              checked ? "bg-indigo-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                checked ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      );
    }

    case "number": {
      const min = field.min ?? 1;
      const max = field.max ?? 8;
      const step = field.step ?? 1;
      const numVal = typeof value === "number" ? value : min;
      return (
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
          <input
            id={inputId}
            type="range"
            min={min}
            max={max}
            step={step}
            value={numVal}
            onChange={(e) => onChange(Number(e.target.value))}
            className="h-1.5 flex-1 cursor-pointer accent-indigo-600"
          />
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onChange(Math.max(min, numVal - step))}
              disabled={numVal <= min}
              aria-label="Decrease count"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-35"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => onChange(Math.min(max, numVal + step))}
              disabled={numVal >= max}
              aria-label="Increase count"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-35"
            >
              +
            </button>
          </div>
        </div>
      );
    }

    case "image":
      return (
        <ImageUploadField
          id={inputId}
          value={typeof value === "string" ? value : ""}
          placeholder={field.placeholder}
          onChange={(nextUrl) => onChange(nextUrl)}
        />
      );

    case "nav-items":
      return (
        <NavItemsField
          items={Array.isArray(value) ? (value as NavItem[]) : []}
          onChange={(nextItems) => onChange(nextItems)}
        />
      );

    case "social-links":
      return (
        <SocialLinksField
          links={Array.isArray(value) ? (value as SocialLink[]) : []}
          onChange={(nextLinks) => onChange(nextLinks)}
        />
      );

    case "product-picker":
      return (
        <ProductSelectorField
          selectedIds={Array.isArray(value) ? (value as string[]) : []}
          displayLimit={
            typeof allValues.productCount === "number"
              ? allValues.productCount
              : 4
          }
          onChange={(nextIds) => onChange(nextIds)}
        />
      );
  }
}
