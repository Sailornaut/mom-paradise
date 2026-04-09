"use client";

import { categories, getProductsByCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-accent-light via-background to-primary-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Top-Rated Mom & Baby Products
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto mb-2">
            Every product is vetted by real moms and experts. We only feature
            items with 4.5+ star ratings and proven track records.
          </p>
          <p className="text-sm text-sage font-medium">
            Prices compared across Amazon, Target, Walmart, and more — updated weekly
          </p>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="bg-white border-b border-card-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto py-4 text-sm font-medium">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="text-text-muted hover:text-primary transition-colors whitespace-nowrap"
              >
                {cat.emoji} {cat.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      {categories.map((category) => {
        const catProducts = getProductsByCategory(category.id);
        return (
          <section
            key={category.id}
            id={category.id}
            className="py-16 md:py-20 even:bg-white"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{category.emoji}</span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  {category.name}
                </h2>
              </div>
              <p className="text-text-muted mb-8 ml-12">
                {category.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {catProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-r from-secondary to-secondary-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Get Weekly Product Picks & Price Alerts
          </h2>
          <p className="text-white/80 mb-6">
            Our editors test dozens of products so you don&apos;t have to. Get
            the best picks and price drops delivered to your inbox.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full text-foreground focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              className="bg-white text-secondary font-medium px-6 py-3 rounded-full hover:bg-accent-light transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
