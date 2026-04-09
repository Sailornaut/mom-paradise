"use client";

import { useState } from "react";
import { Product, getBestPrice, getPriceSavings } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);
  const best = getBestPrice(product);
  const savings = getPriceSavings(product);

  return (
    <div className="bg-card-bg rounded-2xl border border-card-border overflow-hidden hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-white bg-primary px-3 py-1 rounded-full">
            {product.badge}
          </span>
          {product.ageRange && (
            <span className="text-xs text-text-muted">{product.ageRange}</span>
          )}
        </div>

        <div className="flex items-start gap-4">
          <span className="text-4xl flex-shrink-0">{product.image}</span>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-text-muted uppercase tracking-wider">
              {product.brand}
            </p>
            <h3 className="text-lg font-semibold text-foreground leading-tight">
              {product.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-accent text-sm">
                {"★".repeat(Math.floor(product.rating))}
              </span>
              <span className="text-sm text-text-muted">
                {product.rating} ({product.reviewCount.toLocaleString()})
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-text-muted mt-3">{product.description}</p>
      </div>

      {/* Best Price Banner */}
      <div className="mx-6 rounded-xl bg-sage-light/60 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-text-muted uppercase tracking-wider font-medium">
              Best Price
            </p>
            <p className="text-2xl font-bold text-foreground">
              ${best.price.toFixed(2)}
            </p>
            <p className="text-sm text-sage font-medium">{best.name}</p>
          </div>
          <div className="text-right">
            {savings > 0 && (
              <span className="inline-block bg-sage text-white text-xs font-bold px-2 py-1 rounded-full mb-1">
                Save ${savings.toFixed(2)}
              </span>
            )}
            <a
              href={best.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-1 bg-primary text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-primary-dark transition-colors text-center"
            >
              View Deal
            </a>
          </div>
        </div>
      </div>

      {/* Expand/Collapse */}
      <div className="px-6 py-3">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm text-primary font-medium hover:text-primary-dark transition-colors w-full text-left flex items-center justify-between"
        >
          <span>
            {expanded ? "Hide details" : "Compare prices & details"}
          </span>
          <svg
            className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {/* Expanded Details */}
      {expanded && (
        <div className="px-6 pb-6 space-y-4 border-t border-card-border pt-4">
          {/* Why We Love It */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Why We Love It
            </h4>
            <p className="text-sm text-text-muted italic">
              &ldquo;{product.whyWeLoveIt}&rdquo;
            </p>
          </div>

          {/* Highlights */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Key Features
            </h4>
            <ul className="space-y-1">
              {product.highlights.map((h) => (
                <li key={h} className="text-sm text-text-muted flex items-start gap-2">
                  <span className="text-sage mt-0.5">✓</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Price Comparison Table */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Price Comparison
            </h4>
            <div className="space-y-2">
              {product.retailers
                .slice()
                .sort((a, b) => {
                  if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
                  return a.price - b.price;
                })
                .map((retailer) => {
                  const isBest =
                    retailer.inStock &&
                    retailer.price === best.price &&
                    retailer.name === best.name;
                  return (
                    <div
                      key={retailer.name}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        isBest
                          ? "border-sage bg-sage-light/40"
                          : "border-card-border"
                      } ${!retailer.inStock ? "opacity-50" : ""}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-foreground min-w-[100px]">
                          {retailer.name}
                        </span>
                        {isBest && (
                          <span className="text-xs bg-sage text-white px-2 py-0.5 rounded-full">
                            Best Price
                          </span>
                        )}
                        {!retailer.inStock && (
                          <span className="text-xs text-red-400">Out of stock</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-sm font-semibold ${
                            isBest ? "text-sage" : "text-foreground"
                          }`}
                        >
                          ${retailer.price.toFixed(2)}
                        </span>
                        {retailer.inStock ? (
                          <a
                            href={retailer.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-primary font-medium hover:text-primary-dark transition-colors"
                          >
                            Visit →
                          </a>
                        ) : (
                          <span className="text-xs text-text-muted">N/A</span>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
            <p className="text-xs text-text-muted mt-2">
              Prices last checked{" "}
              {product.retailers[0]?.lastChecked || "recently"}.
              Prices may vary.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
