"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Clock, Calendar, Users, ArrowRight } from "lucide-react";
import { use } from "react";

export default function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  // In a real app, fetch data based on the slug
  const programData = {
    title: "Live Corporate Projects",
    subtitle: "Real-world consulting experience to build a stellar CV",
    description: "Partner with top startups and MNCs to solve actual business problems. This 4-week program gives you the hands-on experience that MBB and Big 4 recruiters look for.",
    price: "₹8,499",
    duration: "4 Weeks",
    commitment: "8-10 hrs/week",
    nextCohort: "15th November",
    cohortSize: "25 Students",
    outcomes: [
      "Verifiable work experience for your CV",
      "Direct interaction with startup founders",
      "Certificate of completion & LOR potential",
      "PPO/PPI opportunities for top performers",
    ],
    curriculum: [
      { week: "Week 1", title: "Problem Scoping & Strategy", desc: "Understand the client's business model and define the core problem statement." },
      { week: "Week 2", title: "Market Research & Data Analysis", desc: "Conduct primary and secondary research, analyze data sets to find insights." },
      { week: "Week 3", title: "Solution Framework & Synthesis", desc: "Develop actionable recommendations using standard consulting frameworks." },
      { week: "Week 4", title: "Final Presentation", desc: "Create a winning pitch deck and present to the client's leadership team." },
    ]
  };

  return (
    <div className="flex flex-col min-h-screen bg-background pt-16 sm:pt-20">
      {/* Hero Section */}
      <section className="bg-secondary/30 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Premium Program
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                {programData.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {programData.subtitle}
              </p>
              <div className="flex flex-wrap gap-6 mb-8 text-sm font-medium text-foreground">
                <div className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" /> {programData.duration} ({programData.commitment})</div>
                <div className="flex items-center gap-2"><Calendar className="h-5 w-5 text-primary" /> Starts {programData.nextCohort}</div>
                <div className="flex items-center gap-2"><Users className="h-5 w-5 text-primary" /> {programData.cohortSize}</div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="w-full sm:w-auto font-semibold">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto font-semibold">
                  Download Brochure
                </Button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-card border border-border p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-foreground mb-6">Program Outcomes</h3>
              <ul className="space-y-4">
                {programData.outcomes.map((outcome, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-foreground">{outcome}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-border">
                <div className="text-sm text-muted-foreground mb-1">Program Investment</div>
                <div className="text-4xl font-bold text-foreground mb-4">{programData.price}</div>
                <p className="text-sm text-muted-foreground mb-6">EMI options available at checkout.</p>
                <Button className="w-full shadow-lg shadow-primary/20">Secure Your Spot</Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Program Curriculum</h2>
            <p className="text-muted-foreground text-lg">A rigorous, structured pathway to consulting excellence.</p>
          </div>

          <div className="space-y-8">
            {programData.curriculum.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-bold text-foreground border border-border z-10 shrink-0">
                    {i + 1}
                  </div>
                  {i !== programData.curriculum.length - 1 && (
                    <div className="w-px h-full bg-border my-2" />
                  )}
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl w-full shadow-sm">
                  <div className="text-sm font-bold text-primary mb-2 uppercase tracking-wider">{item.week}</div>
                  <h4 className="text-xl font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
