"use client";

import { Accordion } from "@/components/ui/Accordion";

const faqs = [
  {
    title: "Who are the mentors at MBAPartner?",
    content: "Our mentors are verified professionals currently working at top consulting firms (McKinsey, BCG, Bain) and Big 4 companies. They have successfully navigated the recruitment process themselves and have extensive experience in mentoring candidates.",
  },
  {
    title: "How does the Live Corporate Project work?",
    content: "You will be matched with a partner company (startups to MNCs) to solve a real business problem over 4-6 weeks. You will receive guidance from a mentor throughout the project and present your final solution to the company's leadership.",
  },
  {
    title: "Is this only for MBA students?",
    content: "While tailored for MBA students, early professionals (1-3 years experience) looking to pivot into management consulting or strategy roles will also find immense value in our programs.",
  },
  {
    title: "Do you guarantee placements?",
    content: "We do not guarantee placements, as hiring decisions are ultimately made by the companies. However, we guarantee that you will be fully prepared to ace your interviews, and we provide referrals to top-performing candidates.",
  },
  {
    title: "Can I get a refund if I'm not satisfied?",
    content: "We offer a 100% money-back guarantee after the first session if you feel the mentorship isn't the right fit for you. We want you to be completely confident in the value we provide.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-secondary/20 border-t border-border">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground text-lg">Everything you need to know about our programs.</p>
        </div>
        
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
