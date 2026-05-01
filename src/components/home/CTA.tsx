"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  goal: z.string().min(1, "Please select a goal"),
});

type FormValues = z.infer<typeof formSchema>;

export function CTA() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Form submitted:", data);
    setIsSubmitted(true);
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full max-h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 md:p-14 lg:p-16 flex flex-col justify-center bg-gradient-to-br from-card to-background">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Accelerate Your Career?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Book a free 15-minute profile evaluation call with our experts. Discover the right program to achieve your consulting goals.
              </p>
              
              <ul className="space-y-4">
                {["Profile gap analysis", "Resume feedback", "Actionable next steps"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-10 md:p-14 lg:p-16 bg-secondary/30 lg:border-l border-border/50 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Request Received!</h3>
                    <p className="text-muted-foreground">
                      Our team will reach out to you within 24 hours to schedule your free call.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="text-xl font-bold text-foreground mb-6">Book Your Free Call</h3>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <div>
                        <input
                          {...register("name")}
                          type="text"
                          placeholder="Your Name"
                          className="w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1 px-1">{errors.name.message}</p>}
                      </div>
                      
                      <div>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="Email Address"
                          className="w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1 px-1">{errors.email.message}</p>}
                      </div>

                      <div>
                        <select
                          {...register("goal")}
                          className="w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none text-foreground"
                          defaultValue=""
                        >
                          <option value="" disabled>Select your primary goal</option>
                          <option value="consulting">Break into Consulting</option>
                          <option value="resume">Resume/CV Review</option>
                          <option value="live-projects">Live Corporate Projects</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.goal && <p className="text-red-500 text-xs mt-1 px-1">{errors.goal.message}</p>}
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full mt-2" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Submitting..." : (
                          <>Book Call Now <ArrowRight className="ml-2 h-4 w-4" /></>
                        )}
                      </Button>
                      <p className="text-center text-xs text-muted-foreground mt-4">
                        100% Free. No commitment required.
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
