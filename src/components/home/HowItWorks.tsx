"use client";

import { motion } from "framer-motion";
import { FileSearch, Users, Briefcase, Award } from "lucide-react";

const steps = [
  {
    icon: FileSearch,
    title: "Profile Evaluation",
    description: "Get your profile reviewed by industry experts to identify gaps and areas for immediate improvement.",
  },
  {
    icon: Users,
    title: "1:1 Mentorship",
    description: "Connect with consultants from McKinsey, BCG, Bain, and Big 4 for personalized guidance.",
  },
  {
    icon: Briefcase,
    title: "Live Projects",
    description: "Work on real-world business problems to build a strong, verifiable resume before placements.",
  },
  {
    icon: Award,
    title: "Interview Prep",
    description: "Mock interviews and case prep sessions to help you convert your dream company.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-wider text-primary uppercase mb-3">The Process</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How MBAPartner Works</h3>
          <p className="text-muted-foreground text-lg">A structured, proven pathway to transform you from a candidate to a top-tier consultant.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Connector line for large screens */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-[2px] bg-gradient-to-r from-border to-transparent" />
              )}
              
              <div className="w-20 h-20 rounded-2xl bg-background border border-border shadow-sm flex items-center justify-center mb-6 group-hover:border-primary/50 group-hover:shadow-primary/20 transition-all duration-300 relative z-10">
                <step.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-md">
                  {index + 1}
                </div>
              </div>
              
              <h4 className="text-xl font-bold text-foreground mb-3">{step.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
