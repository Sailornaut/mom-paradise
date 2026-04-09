import Link from "next/link";

const team = [
  {
    name: "Jessica Park",
    role: "Founder & CEO",
    bio: "Mom of 3. Former product manager who couldn't find one place for honest mom advice.",
    emoji: "👩‍💼",
  },
  {
    name: "Dr. Sarah Mitchell",
    role: "Head of Content",
    bio: "Board-certified pediatrician and mom of twins. Makes medical info actually understandable.",
    emoji: "👩‍⚕️",
  },
  {
    name: "Carla Nguyen",
    role: "Community Lead",
    bio: "Former social worker, now full-time community builder. Mom to a spirited toddler.",
    emoji: "🤝",
  },
  {
    name: "Rachel Kim",
    role: "Product Reviews Editor",
    bio: "Consumer tech journalist turned baby gear expert. Tests every product herself.",
    emoji: "🔍",
  },
];

const values = [
  {
    title: "Honest Reviews",
    description: "We never accept paid placements. Every product recommendation is based on real testing and real mom feedback.",
    emoji: "✅",
  },
  {
    title: "Expert-Backed Content",
    description: "Our articles are reviewed by pediatricians, lactation consultants, and mental health professionals.",
    emoji: "🩺",
  },
  {
    title: "Inclusive Community",
    description: "Every mom is welcome here — regardless of how you feed, birth, work, or parent. No judgment, ever.",
    emoji: "🌈",
  },
  {
    title: "Mom-First Design",
    description: "Built by moms, for moms. Everything is designed to be accessible with one hand and minimal brain power.",
    emoji: "📱",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-light via-background to-accent-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Mom Paradise
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            We started Mom Paradise because motherhood shouldn&apos;t require 47 browser tabs and a PhD in baby gear research.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card-bg rounded-3xl border border-card-border p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-text-muted leading-relaxed">
              <p>
                When our founder Jessica had her first baby in 2021, she found herself
                drowning in information. Amazon had 50,000 stroller listings. Google had
                a million conflicting sleep training articles. And the mom groups she
                joined were either too judgmental or full of spam.
              </p>
              <p>
                She wished there was <strong className="text-foreground">one place</strong> that
                brought together the best products, the most trustworthy articles, and
                a genuinely supportive community — all without the noise.
              </p>
              <p>
                So in 2023, she built it. Mom Paradise started as a simple blog and has
                grown into a community of over 50,000 moms who share one thing in common:
                the belief that motherhood is better when we do it together.
              </p>
              <p>
                Today, our team of editors, medical reviewers, and community moderators
                work every day to make sure Mom Paradise is the most helpful, honest, and
                welcoming corner of the internet for moms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card-bg rounded-2xl border border-card-border p-6 flex gap-4"
              >
                <span className="text-3xl flex-shrink-0">{value.emoji}</span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Team Behind the Magic
            </h2>
            <p className="text-text-muted text-lg">
              Real moms building something they wish existed when they needed it most.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-card-bg rounded-2xl border border-card-border p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-20 h-20 rounded-full bg-primary-light flex items-center justify-center text-4xl mx-auto mb-4">
                  {member.emoji}
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-sm text-primary font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-text-muted">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Want to Join Our Mission?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Whether you want to write for us, partner with us, or just say hi — we&apos;d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/community"
              className="bg-white text-primary px-8 py-3 rounded-full text-lg font-medium hover:bg-primary-light transition-colors"
            >
              Join the Community
            </Link>
            <button className="bg-transparent text-white border-2 border-white px-8 py-3 rounded-full text-lg font-medium hover:bg-white/10 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
