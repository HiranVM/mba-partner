"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-16 md:pt-24 lg:pt-32 pb-16 md:pb-24">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 lg:gap-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary w-fit text-sm font-medium border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              India's #1 Platform for MBA Candidates
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
              Accelerate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Consulting Career</span> with Top Mentors.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[600px]">
              Join MBAPartner to get personalized mentorship, participate in live projects, and secure your dream placements at MBB and Big 4 firms.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button size="lg" className="gap-2 font-semibold">
                Book Free Mentorship Call <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="font-semibold">
                Explore Programs
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-border/50">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center overflow-hidden">
                    <Image src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Student" width={40} height={40} />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-medium text-foreground">Trusted by 5,000+ students</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-[500px] lg:max-w-none"
          >
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden border border-border/50 bg-card shadow-2xl shadow-primary/5">
              {/* Dummy Image for Hero */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary to-background flex items-center justify-center">
                <Image 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" 
                  alt="Mentorship Session" 
                  fill
                  className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                />
              </div>

              {/* Floating badges */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute top-6 left-6 md:-left-6 bg-card border border-border p-3 rounded-xl shadow-xl flex items-center gap-3 backdrop-blur-md"
              >
                <div className="bg-green-500/10 p-2 rounded-lg text-green-500">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Placement Rate</p>
                  <p className="text-sm font-bold text-foreground">94.8% Success</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute bottom-6 right-6 md:-right-6 bg-card border border-border p-3 rounded-xl shadow-xl flex items-center gap-3 backdrop-blur-md"
              >
                 <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Star className="h-6 w-6 fill-current" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Top Mentors</p>
                  <p className="text-sm font-bold text-foreground">MBB & Big 4</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
