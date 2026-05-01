"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const testimonials = [
  {
    content: "The 1:1 mentorship program completely changed my approach to case interviews. I went from struggling with basic frameworks to securing an offer at BCG within 3 months. The personalized feedback was invaluable.",
    author: "Rahul V.",
    role: "Incoming Associate",
    company: "BCG",
    image: "https://i.pravatar.cc/150?img=11",
    tag: "1:1 Mentorship",
  },
  {
    content: "The live corporate project I did through MBAPartner was the main talking point in all my final placements. It gave me the practical edge over other candidates and helped me understand real GTM strategies.",
    author: "Priya S.",
    role: "Management Trainee",
    company: "HUL",
    image: "https://i.pravatar.cc/150?img=5",
    tag: "Live Projects",
  },
  {
    content: "My resume was getting rejected constantly. The mentor helped me restructure it completely, highlighting the right impact metrics. Got shortlisted for top 3 consulting firms.",
    author: "Aditya M.",
    role: "Consultant",
    company: "Deloitte",
    image: "https://i.pravatar.cc/150?img=12",
    tag: "Resume Review",
  },
  {
    content: "The case competition mastery course gave us the exact structure needed to win. Our team secured national runner-up in the L'Oréal Brandstorm using the templates provided.",
    author: "Sneha K.",
    role: "MBA Candidate",
    company: "IIM Ahmedabad",
    image: "https://i.pravatar.cc/150?img=9",
    tag: "Case Mastery",
  },
  {
    content: "I was skeptical about guesstimates, but the structured approach taught here is foolproof. I breezed through the tricky sizing questions in my McKinsey interview.",
    author: "Karan T.",
    role: "Business Analyst",
    company: "McKinsey",
    image: "https://i.pravatar.cc/150?img=14",
    tag: "Guesstimates",
  },
  {
    content: "The biggest value add was the mock interviews with actual Big 4 consultants. They simulated the exact pressure and style of the real thing.",
    author: "Meera R.",
    role: "Senior Analyst",
    company: "EY Parthenon",
    image: "https://i.pravatar.cc/150?img=20",
    tag: "1:1 Mentorship",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background pt-16 sm:pt-20">
      {/* Header */}
      <section className="bg-background py-16 md:py-24 relative overflow-hidden border-b border-border">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-blue-600/10 to-transparent blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-500 w-fit text-sm font-medium border border-green-500/20 mb-6">
            <CheckCircle2 className="h-4 w-4" /> 500+ Offers Secured
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
          >
            Real Stories, Real Results.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            See how our tailored programs and expert mentors have transformed careers and secured placements at top firms globally.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
             <Button size="lg" className="shadow-lg shadow-primary/20">
                Book Your Success Call Today
             </Button>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border flex flex-col relative break-inside-avoid shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-1 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
                    {testimonial.tag}
                  </span>
                </div>
                
                <p className="text-foreground text-base leading-relaxed mb-8 italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/50">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-background shadow-sm">
                    <Image src={testimonial.image} alt={testimonial.author} fill className="object-cover" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground text-sm">{testimonial.author}</h5>
                    <p className="text-xs font-medium text-muted-foreground">{testimonial.role}, <span className="text-foreground">{testimonial.company}</span></p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
