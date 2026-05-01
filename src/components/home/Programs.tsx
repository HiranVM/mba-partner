"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check } from "lucide-react";

const programs = [
  {
    title: "Master Placements Bootcamp",
    description: "End-to-end placement preparation with intensive mentorship and structured roadmap.",
    features: [
      "Full placement roadmap",
      "Advanced mock interviews",
      "Live sessions",
      "Priority mentorship",
    ],
    price: "₹8,499",
    tag: "Popular",
  },
  {
    slug: "bootcamp-live-project",
    title: "Master Bootcamp + Live Project",
    description: "Advanced bootcamp combined with hands-on live projects.",
    features: [
      "Bootcamp training",
      "Live project",
      "Real-world exposure",
      "Certification",
    ],
    price: "₹10,999",
  },
  {
    slug: "full-combo",
    title: "Bootcamp + Case Comp + Live Project",
    description: "Complete career package covering placements, cases, and projects.",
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

export function Programs() {
  return (
    <section id="programs" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-wider text-primary uppercase mb-3">Our Offerings</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Programs Designed for Success</h3>
            <p className="text-muted-foreground text-lg">Curated experiences to bridge the gap between academia and top-tier consulting.</p>
          </div>
          <Button variant="outline" className="hidden md:flex">View All Programs</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`h-full flex flex-col relative group hover:border-primary/50 transition-colors ${program.tag ? 'border-primary/50 shadow-lg shadow-primary/10' : ''}`}>
                {program.tag && (
                  <div className="absolute top-0 right-6 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {program.tag}
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{program.title}</CardTitle>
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
                  <Button className="w-full group-hover:bg-primary/90">
                    Enroll Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="w-full sm:w-auto">View All Programs</Button>
        </div>
      </div>
    </section>
  );
}
