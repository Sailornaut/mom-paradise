import Link from "next/link";
import { getFeaturedProducts, getBestPrice } from "@/data/products";

const latestArticles = [
  {
    title: "First Trimester Survival Guide: What No One Tells You",
    category: "Pregnancy",
    readTime: "8 min read",
    color: "bg-primary-light",
  },
  {
    title: "The Best Sleep Training Methods Compared",
    category: "Baby Sleep",
    readTime: "12 min read",
    color: "bg-sage-light",
  },
  {
    title: "Postpartum Recovery: A Week-by-Week Timeline",
    category: "Postpartum",
    readTime: "10 min read",
    color: "bg-lavender-light",
  },
];

const communityHighlights = [
  {
    group: "Due Date Buddies",
    members: "2.4K",
    description: "Connect with moms due the same month as you.",
    emoji: "🤰",
  },
  {
    group: "Breastfeeding Support",
    members: "5.1K",
    description: "Tips, encouragement, and real talk about nursing.",
    emoji: "🤱",
  },
  {
    group: "Working Mom Life",
    members: "3.8K",
    description: "Balancing career and motherhood — no judgment zone.",
    emoji: "💼",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-light via-background to-lavender-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6">
              Your Motherhood Journey,{" "}
              <span className="text-primary">All in One Place</span>
            </h1>
            <p className="text-lg md:text-xl text-text-muted mb-8 leading-relaxed">
              Discover top-rated products, expert-backed articles, and a
              community of moms who get it. Whether you&apos;re expecting or raising
              toddlers, we&apos;ve got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-primary text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-primary-dark transition-colors"
              >
                Explore Products
              </Link>
              <Link
                href="/community"
                className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-full text-lg font-medium hover:bg-primary-light transition-colors"
              >
                Join the Community
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-lavender/10 rounded-full blur-3xl" />
      </section>

      {/* Trusted By */}
      <section className="bg-white py-8 border-b border-card-border">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-text-muted uppercase tracking-wider mb-4">
            Trusted by 50,000+ moms nationwide
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-text-muted/50 text-lg font-medium">
            <span>BabyCenter</span>
            <span>What to Expect</span>
            <span>The Bump</span>
            <span>Motherly</span>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Top-Rated Products Moms Love
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              Curated and reviewed by real moms. Best prices compared across top retailers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {getFeaturedProducts().map((product) => {
              const best = getBestPrice(product);
              return (
                <Link
                  key={product.id}
                  href="/products"
                  className="bg-card-bg rounded-2xl border border-card-border p-6 hover:shadow-lg transition-shadow group"
                >
                  <div className="text-5xl mb-4">{product.image}</div>
                  <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                    {product.brand}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mt-1 mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-text-muted mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="text-accent">{"★".repeat(Math.floor(product.rating))}</span>
                      <span className="text-sm text-text-muted ml-1">{product.rating}</span>
                    </div>
                    <span className="text-sm font-semibold text-sage">
                      From ${best.price.toFixed(2)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link href="/products" className="text-primary font-medium hover:text-primary-dark transition-colors">
              Compare all products & prices &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Latest from the Blog
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              Expert advice, real stories, and practical tips for every stage.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <Link
                key={article.title}
                href="/articles"
                className="group rounded-2xl border border-card-border overflow-hidden hover:shadow-lg transition-shadow bg-card-bg"
              >
                <div className={`${article.color} h-48 flex items-center justify-center`}>
                  <span className="text-4xl opacity-40">📖</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span className="text-xs text-text-muted">{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/articles" className="text-primary font-medium hover:text-primary-dark transition-colors">
              Read more articles &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find Your Mom Tribe
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              Join thousands of moms in supportive groups. Ask questions, share wins, and never feel alone.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {communityHighlights.map((group) => (
              <div
                key={group.group}
                className="bg-card-bg rounded-2xl border border-card-border p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{group.emoji}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{group.group}</h3>
                <p className="text-sm text-text-muted mb-4">{group.description}</p>
                <span className="text-sm font-medium text-sage">{group.members} members</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/community"
              className="bg-primary text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-primary-dark transition-colors inline-block"
            >
              Join the Community
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Simplify Motherhood?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join Mom Paradise today and get access to curated product picks, expert articles, and an amazing community.
          </p>
          <Link
            href="/community"
            className="bg-white text-primary px-8 py-3 rounded-full text-lg font-medium hover:bg-primary-light transition-colors inline-block"
          >
            Get Started — It&apos;s Free
          </Link>
        </div>
      </section>
    </div>
  );
}
