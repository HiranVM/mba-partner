"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    content: "The 1:1 mentorship program completely changed my approach to case interviews. I went from struggling with basic frameworks to securing an offer at BCG within 3 months.",
    author: "Nishant Khandelwal",
    role: "IIM Ahmedabad",
    image: "/images/nishant.avif",
  },
  {
    content: "The live corporate project I did through MBAPartner was the main talking point in all my final placements. It gave me the practical edge over other candidates.",
    author: "Shen Shaji",
    role: "IIM Bangalore",
    image: "/images/shen.avif",
  },
  {
    content: "My resume was getting rejected constantly. The mentor helped me restructure it completely, highlighting the right impact metrics. Got shortlisted for top 3 consulting firms.",
    author: "Rutuja Thorat",
    role: "IIM Calcutta",
    image: "/images/rutuja.avif",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-wider text-primary uppercase mb-3">Success Stories</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Don't Just Take Our Word For It</h3>
          <p className="text-muted-foreground text-lg">See how MBAPartner has helped students achieve their dream consulting roles.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card p-8 rounded-2xl border border-border flex flex-col h-full relative"
            >
              <div className="flex items-center gap-1 text-yellow-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-foreground text-base leading-relaxed flex-1 mb-8 italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-border">
                  <Image src={testimonial.image} alt={testimonial.author} fill className="object-cover" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-sm">{testimonial.author}</h5>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
