"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-card-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌸</span>
              <span className="text-xl font-bold text-primary">
                Mom Paradise
              </span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              Your one-stop destination for everything motherhood. From trusted
              product reviews to a supportive community of moms.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  Top Products
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  Articles & Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  Community
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products#strollers"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  Strollers & Car Seats
                </Link>
              </li>
              <li>
                <Link
                  href="/products#feeding"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  Feeding & Nursing
                </Link>
              </li>
              <li>
                <Link
                  href="/products#nursery"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  Nursery Essentials
                </Link>
              </li>
              <li>
                <Link
                  href="/products#self-care"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  Mom Self-Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Stay in Touch</h4>
            <p className="text-text-muted text-sm mb-3">
              Get weekly tips, product picks, and community highlights.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-card-border focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-dark transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-card-border mt-8 pt-8 text-center text-sm text-text-muted">
          <p>&copy; {new Date().getFullYear()} Mom Paradise. Made with love for moms everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
