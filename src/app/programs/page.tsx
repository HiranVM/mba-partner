"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const allPrograms = [
  // 🔥 Placement Programs
  {
    slug: "placements-preparation",
    title: "Placements Preparation",
    description: "Comprehensive training to crack internships and final placements.",
    category: "Placement Programs",
    features: [
      "Resume building",
      "Mock interviews",
      "GD preparation",
      "Company-specific prep",
    ],
    price: "₹6,999",
  },
  {
    slug: "master-placements-bootcamp",
    title: "Master Placements Bootcamp",
    description: "End-to-end placement preparation with intensive mentorship and structured roadmap.",
    category: "Placement Programs",
    features: [
      "Full placement roadmap",
      "Advanced mock interviews",
      "Live sessions",
      "Priority mentorship",
    ],
    price: "₹8,499",
    tag: "Popular",
  },

  // 🔥 Placement Combos
  {
    slug: "placements-case-combo",
    title: "Placements Preparation + Case Competition",
    description: "Combine placement prep with case competition mastery.",
    category: "Placement Combos",
    features: [
      "Placement training",
      "Case frameworks",
      "Mock case sessions",
      "Interview preparation",
    ],
    price: "₹8,999",
  },
  {
    slug: "bootcamp-case-combo",
    title: "Master Bootcamp + Case Competition",
    description: "Advanced placement bootcamp with case competition training.",
    category: "Placement Combos",
    features: [
      "Bootcamp access",
      "Case solving sessions",
      "Framework training",
      "Mentor feedback",
    ],
    price: "₹10,499",
  },
  {
    slug: "placements-live-project",
    title: "Placements Preparation + Live Project",
    description: "Placement training with real-world project experience.",
    category: "Placement Combos",
    features: [
      "Placement prep",
      "Live project experience",
      "Mentor guidance",
      "Certificate",
    ],
    price: "₹9,499",
  },
  {
    slug: "bootcamp-live-project",
    title: "Master Bootcamp + Live Project",
    description: "Advanced bootcamp combined with hands-on live projects.",
    category: "Placement Combos",
    features: [
      "Bootcamp training",
      "Live project",
      "Real-world exposure",
      "Certification",
    ],
    price: "₹10,999",
  },

  // 🔥 Live Projects
  {
    slug: "1-domain-1-month",
    title: "1 Domain - 1 Month",
    description: "Work on a single domain project for one month.",
    category: "Live Projects",
    features: [
      "1 domain project",
      "Hands-on work",
      "Mentor support",
      "Certificate",
    ],
    price: "₹4,000",
  },
  {
    slug: "1-domain-2-months",
    title: "1 Domain - 2 Months",
    description: "Extended project experience with deeper learning.",
    category: "Live Projects",
    features: [
      "2 months duration",
      "Real-world tasks",
      "Mentorship",
      "Certificate",
    ],
    price: "₹6,500",
  },
  {
    slug: "2-domains-1-month",
    title: "2 Domains - 1 Month",
    description: "Work across two domains within one month.",
    category: "Live Projects",
    features: [
      "2 domains exposure",
      "Hands-on work",
      "Mentor guidance",
      "Certificate",
    ],
    price: "₹6,500",
  },
  {
    slug: "2-domains-2-months",
    title: "2 Domains - 2 Months",
    description: "Deep multi-domain project experience.",
    category: "Live Projects",
    features: [
      "2 domains",
      "2 months duration",
      "Advanced tasks",
      "Certification",
    ],
    price: "₹10,500",
  },

  // 🔥 Case Competition
  {
    slug: "case-competition",
    title: "Case Competition Program",
    description: "Master frameworks and strategies to win competitions.",
    category: "Case Competition",
    features: [
      "Case frameworks",
      "Live solving",
      "Deck building",
      "Mentor feedback",
    ],
    price: "₹2,999",
  },
  {
    slug: "case-live-project",
    title: "Case Competition + Live Project",
    description: "Combine case competition prep with live projects.",
    category: "Case Competition",
    features: [
      "Case training",
      "Live project",
      "Mentorship",
      "Certification",
    ],
    price: "₹7,500",
  },

  // 🔥 All-in-One
  {
    slug: "full-combo",
    title: "Master Bootcamp + Case Competition + Live Project",
    description: "Complete career package covering placements, cases, and projects.",
    category: "All-in-One",
    features: [
      "Bootcamp training",
      "Case competition",
      "Live project",
      "End-to-end preparation",
    ],
    price: "₹13,999",
    tag: "Best Value",
  },
];

const categories = ["All", "Placement Programs", "Placement Combos", "Live Projects", "Case Competition", "All-in-One"];

export default function ProgramsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPrograms = activeCategory === "All" 
    ? allPrograms 
    : allPrograms.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen bg-background pt-16 sm:pt-20">
      {/* Header */}
      <section className="bg-secondary/30 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
          >
            Explore Our Programs
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Choose the right pathway to accelerate your consulting career. From profile building to final interview prep, we have you covered.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-16">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program, index) => (
              <motion.div
                key={program.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className={`h-full flex flex-col relative group hover:border-primary/50 transition-colors ${program.tag ? 'border-primary/50 shadow-lg shadow-primary/10' : ''}`}>
                  {program.tag && (
                    <div className="absolute top-0 right-6 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      {program.tag}
                    </div>
                  )}
                  <CardHeader>
                    <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{program.category}</div>
                    <CardTitle className="text-2xl">{program.title}</CardTitle>
                    <CardDescription className="mt-2 text-base">{program.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="text-3xl font-bold text-foreground mb-6">{program.price}</div>
                    <ul className="space-y-3">
                      {program.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/programs/${program.slug}`} className="w-full">
                      <Button className="w-full group-hover:bg-primary/90">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No programs found in this category.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
