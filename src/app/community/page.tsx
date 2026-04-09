"use client";

import { useState } from "react";

const groups = [
  {
    name: "Due Date Buddies",
    members: "2,431",
    posts: "150+/week",
    emoji: "🤰",
    description: "Connect with moms due the same month as you. Share milestones, symptoms, and excitement.",
    color: "bg-primary-light",
    topics: ["Bump photos", "Birth plans", "Name ideas", "Weekly check-ins"],
  },
  {
    name: "Breastfeeding Support",
    members: "5,120",
    posts: "200+/week",
    emoji: "🤱",
    description: "Tips, encouragement, and real talk about nursing. Lactation consultants drop in weekly.",
    color: "bg-accent-light",
    topics: ["Latching help", "Pumping tips", "Supply boosting", "Weaning support"],
  },
  {
    name: "Working Mom Life",
    members: "3,847",
    posts: "120+/week",
    emoji: "💼",
    description: "Balancing career and motherhood — no judgment zone. Share wins, vent, and get advice.",
    color: "bg-sage-light",
    topics: ["Daycare reviews", "Pumping at work", "Time management", "Career growth"],
  },
  {
    name: "Single Moms Strong",
    members: "1,892",
    posts: "80+/week",
    emoji: "💪",
    description: "A supportive space for single moms. You're not alone on this journey.",
    color: "bg-lavender-light",
    topics: ["Co-parenting", "Financial tips", "Self-care", "Legal advice"],
  },
  {
    name: "First-Time Moms",
    members: "8,234",
    posts: "300+/week",
    emoji: "🌟",
    description: "No question is too basic. Learn, share, and grow with other new moms.",
    color: "bg-primary-light",
    topics: ["Newborn care", "Postpartum life", "Baby gear", "Milestone tracking"],
  },
  {
    name: "Toddler Wranglers",
    members: "4,567",
    posts: "180+/week",
    emoji: "🏃",
    description: "Survived infancy? Welcome to toddlerhood. Tips for tantrums, meals, and play.",
    color: "bg-accent-light",
    topics: ["Picky eaters", "Potty training", "Activities", "Behavior tips"],
  },
];

const discussions = [
  {
    title: "Best overnight diapers? My 8-month-old soaks through everything!",
    author: "MamaBear_Sarah",
    group: "First-Time Moms",
    replies: 47,
    likes: 83,
    time: "2 hours ago",
  },
  {
    title: "Just got promoted at work while 7 months pregnant! 🎉",
    author: "CareerMomJen",
    group: "Working Mom Life",
    replies: 92,
    likes: 215,
    time: "4 hours ago",
  },
  {
    title: "Sleep regression at 4 months — please tell me it ends",
    author: "TiredButBlessed",
    group: "First-Time Moms",
    replies: 63,
    likes: 156,
    time: "6 hours ago",
  },
  {
    title: "Favorite healthy toddler lunch ideas? Need inspiration!",
    author: "OrganicMomma",
    group: "Toddler Wranglers",
    replies: 38,
    likes: 72,
    time: "8 hours ago",
  },
  {
    title: "How I increased my supply with power pumping — full schedule inside",
    author: "PumpQueen_Lisa",
    group: "Breastfeeding Support",
    replies: 124,
    likes: 341,
    time: "10 hours ago",
  },
];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<"groups" | "discussions">("groups");

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-sage-light via-background to-primary-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Mom Community
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto mb-8">
            A safe, supportive space where moms connect, share, and lift each other up.
            No judgment — just real talk and real support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-primary-dark transition-colors">
              Create Free Account
            </button>
            <button className="bg-white text-foreground border border-card-border px-8 py-3 rounded-full text-lg font-medium hover:border-primary transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-card-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-primary">50K+</p>
              <p className="text-sm text-text-muted">Active Members</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-secondary">6</p>
              <p className="text-sm text-text-muted">Support Groups</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">1K+</p>
              <p className="text-sm text-text-muted">Posts Per Week</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-sage">24/7</p>
              <p className="text-sm text-text-muted">Community Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white border-b border-card-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("groups")}
              className={`py-4 border-b-2 font-medium transition-colors ${
                activeTab === "groups"
                  ? "border-primary text-primary"
                  : "border-transparent text-text-muted hover:text-foreground"
              }`}
            >
              Groups
            </button>
            <button
              onClick={() => setActiveTab("discussions")}
              className={`py-4 border-b-2 font-medium transition-colors ${
                activeTab === "discussions"
                  ? "border-primary text-primary"
                  : "border-transparent text-text-muted hover:text-foreground"
              }`}
            >
              Trending Discussions
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === "groups" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map((group) => (
                <div
                  key={group.name}
                  className="bg-card-bg rounded-2xl border border-card-border overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className={`${group.color} p-6`}>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{group.emoji}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {group.name}
                        </h3>
                        <p className="text-sm text-text-muted">
                          {group.members} members · {group.posts}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-text-muted mb-4">
                      {group.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {group.topics.map((topic) => (
                        <span
                          key={topic}
                          className="text-xs bg-background px-3 py-1 rounded-full text-text-muted"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                    <button className="w-full bg-primary text-white py-2 rounded-full font-medium hover:bg-primary-dark transition-colors">
                      Join Group
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-4">
              {discussions.map((post) => (
                <div
                  key={post.title}
                  className="bg-card-bg rounded-2xl border border-card-border p-6 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-text-muted">
                        <span className="font-medium text-foreground/70">
                          {post.author}
                        </span>
                        <span>in {post.group}</span>
                        <span>· {post.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 mt-4 text-sm text-text-muted">
                    <span className="flex items-center gap-1">
                      <span className="text-primary">♥</span> {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <span>💬</span> {post.replies} replies
                    </span>
                  </div>
                </div>
              ))}
              <div className="text-center pt-4">
                <button className="bg-card-bg border border-card-border text-foreground px-8 py-3 rounded-full font-medium hover:border-primary hover:text-primary transition-colors">
                  View All Discussions
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-sage to-secondary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Your Mom Tribe is Waiting
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join 50,000+ moms who support each other every single day. Free to join, always.
          </p>
          <button className="bg-white text-sage px-8 py-3 rounded-full text-lg font-medium hover:bg-sage-light transition-colors">
            Create Free Account
          </button>
        </div>
      </section>
    </div>
  );
}
