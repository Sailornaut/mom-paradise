import Link from "next/link";

const featuredArticle = {
  title: "The Ultimate Guide to Your First Year of Motherhood",
  excerpt:
    "From sleepless nights to first smiles — everything you need to know about navigating your baby's first 12 months with confidence and joy.",
  category: "Motherhood",
  author: "Dr. Sarah Mitchell",
  readTime: "15 min read",
  date: "April 5, 2026",
};

const articles = [
  {
    title: "First Trimester Survival Guide: What No One Tells You",
    excerpt: "The honest truth about weeks 1-12, from morning sickness hacks to emotional rollercoasters.",
    category: "Pregnancy",
    author: "Emily Rodriguez",
    readTime: "8 min read",
    date: "April 2, 2026",
    color: "bg-primary-light",
  },
  {
    title: "The Best Sleep Training Methods Compared",
    excerpt: "Ferber, Chair Method, Gentle Fading — we break down every approach so you can find what works.",
    category: "Baby Sleep",
    author: "Dr. Lisa Chen",
    readTime: "12 min read",
    date: "March 28, 2026",
    color: "bg-sage-light",
  },
  {
    title: "Postpartum Recovery: A Week-by-Week Timeline",
    excerpt: "What to expect physically and emotionally in the weeks after delivery.",
    category: "Postpartum",
    author: "Dr. Maria Santos",
    readTime: "10 min read",
    date: "March 22, 2026",
    color: "bg-lavender-light",
  },
  {
    title: "Baby-Led Weaning: A Complete Starter Guide",
    excerpt: "How to safely introduce solid foods and raise an adventurous eater from day one.",
    category: "Feeding",
    author: "Katie Thompson, RD",
    readTime: "9 min read",
    date: "March 18, 2026",
    color: "bg-accent-light",
  },
  {
    title: "Managing Mom Guilt: Why You're Doing Better Than You Think",
    excerpt: "A therapist's perspective on the pressure moms face and how to silence the inner critic.",
    category: "Mental Health",
    author: "Dr. Amanda Price",
    readTime: "7 min read",
    date: "March 14, 2026",
    color: "bg-primary-light",
  },
  {
    title: "Budget-Friendly Nursery Ideas That Look Amazing",
    excerpt: "Create a Pinterest-worthy nursery without breaking the bank. Real ideas under $500.",
    category: "Nursery",
    author: "Jen Holloway",
    readTime: "6 min read",
    date: "March 10, 2026",
    color: "bg-sage-light",
  },
  {
    title: "When to Call the Pediatrician: A New Mom's Checklist",
    excerpt: "Fevers, rashes, fussiness — a clear guide to what's normal and when to seek help.",
    category: "Baby Health",
    author: "Dr. Rachel Kim",
    readTime: "8 min read",
    date: "March 5, 2026",
    color: "bg-lavender-light",
  },
  {
    title: "Returning to Work After Maternity Leave",
    excerpt: "Practical tips for the transition back, from pumping at the office to managing the emotional shift.",
    category: "Working Moms",
    author: "Carla Nguyen",
    readTime: "11 min read",
    date: "March 1, 2026",
    color: "bg-accent-light",
  },
  {
    title: "Partner Communication: Staying Connected as New Parents",
    excerpt: "How to keep your relationship strong when sleep-deprived and overwhelmed.",
    category: "Relationships",
    author: "Dr. James Porter",
    readTime: "7 min read",
    date: "February 25, 2026",
    color: "bg-primary-light",
  },
];

const categories = [
  "All",
  "Pregnancy",
  "Postpartum",
  "Baby Sleep",
  "Feeding",
  "Mental Health",
  "Baby Health",
  "Working Moms",
  "Nursery",
  "Relationships",
];

export default function ArticlesPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-lavender-light via-background to-sage-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Articles & Expert Advice
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Real talk, expert guidance, and practical tips from doctors, therapists, and moms who&apos;ve been there.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b border-card-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto py-4">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  cat === "All"
                    ? "bg-primary text-white"
                    : "bg-card-bg border border-card-border text-text-muted hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-8 md:p-12 text-white">
            <span className="text-sm font-medium uppercase tracking-wider text-white/70">
              Featured Article
            </span>
            <h2 className="text-2xl md:text-4xl font-bold mt-3 mb-4">
              {featuredArticle.title}
            </h2>
            <p className="text-white/80 text-lg mb-6 max-w-2xl">
              {featuredArticle.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
              <span>By {featuredArticle.author}</span>
              <span>·</span>
              <span>{featuredArticle.readTime}</span>
              <span>·</span>
              <span>{featuredArticle.date}</span>
            </div>
            <button className="mt-6 bg-white text-primary px-6 py-2 rounded-full font-medium hover:bg-primary-light transition-colors">
              Read Article
            </button>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article
                key={article.title}
                className="group bg-card-bg rounded-2xl border border-card-border overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className={`${article.color} h-40 flex items-center justify-center`}>
                  <span className="text-4xl opacity-30">📖</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span className="text-xs text-text-muted">{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-text-muted mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">{article.author}</span>
                    <span className="text-text-muted">{article.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-card-bg border border-card-border text-foreground px-8 py-3 rounded-full font-medium hover:border-primary hover:text-primary transition-colors">
              Load More Articles
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
