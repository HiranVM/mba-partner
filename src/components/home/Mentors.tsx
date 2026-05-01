"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/Card";
import Image from "next/image";

const mentors = [
  {
    name: "Rohan Sharma",
    role: "Management Consultant",
    company: "McKinsey & Company",
    image: "https://i.pravatar.cc/300?img=11",
    expertise: ["Strategy", "Case Prep", "Resume Review"],
  },
  {
    name: "Ananya Gupta",
    role: "Senior Consultant",
    company: "BCG",
    image: "https://i.pravatar.cc/300?img=5",
    expertise: ["GTM Strategy", "Mock Interviews", "PPM"],
  },
  {
    name: "Vikram Mehta",
    role: "Manager",
    company: "Bain & Company",
    image: "https://i.pravatar.cc/300?img=12",
    expertise: ["Private Equity", "Case Frameworks"],
  },
  {
    name: "Neha Singh",
    role: "Strategy Consultant",
    company: "EY Parthenon",
    image: "https://i.pravatar.cc/300?img=9",
    expertise: ["M&A", "Live Projects", "Mentorship"],
  },
];

export function Mentors() {
  return (
    <section id="mentors" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-wider text-primary uppercase mb-3">Our Mentors</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Learn from the Best</h3>
          <p className="text-muted-foreground text-lg">Our mentors have walked the path you are on and are here to guide you to success.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden group bg-card hover:border-primary/40 transition-colors">
                <div className="relative h-64 w-full overflow-hidden bg-muted">
                  <Image
                    src={mentor.image}
                    alt={mentor.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                      <h4 className="font-bold text-lg text-foreground">{mentor.name}</h4>
                      <p className="text-sm text-primary font-medium">{mentor.company}</p>
                    </div>
                    <a href="#" className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                      <svg xmlns="http://www.svg.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </a>
                  </div>
                </div>
                <CardContent className="pt-4 pb-6">
                  <p className="text-sm text-muted-foreground mb-3">{mentor.role}</p>
                  <div className="flex flex-wrap gap-2">
                    {mentor.expertise.map((exp, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded-md border border-border">
                        {exp}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
