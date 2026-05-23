"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Arjun Sharma", role: "CS Student, IIT Delhi", avatar: "AS", content: "The GitHub portfolio template got me 3 interview callbacks in 2 weeks. The README structure alone is worth 10x the price.", rating: 5, product: "GitHub Portfolio Kit" },
  { name: "Fatima Al-Hassan", role: "Recent CS Graduate", avatar: "FA", content: "NexaKit's resume system helped me land my first dev job. The ATS optimization tips were things I never knew existed.", rating: 5, product: "Resume Pro System" },
  { name: "Carlos Mendez", role: "Freelance Developer", avatar: "CM", content: "The AI prompt packs save me 2-3 hours every single day. I've used them for client projects and they consistently deliver.", rating: 5, product: "Developer AI Pack" },
  { name: "Priya Nair", role: "Product Designer", avatar: "PN", content: "The study toolkit completely changed how I prepare for interviews. The Notion templates are incredibly well-structured.", rating: 5, product: "Student Productivity Kit" },
  { name: "Ahmed Okafor", role: "Software Engineer", avatar: "AO", content: "Bought the full bundle. Best $49 I've spent. The developer prompt pack alone has helped me 10x my coding speed.", rating: 5, product: "Starter Bundle" },
  { name: "Lin Wei", role: "CS Sophomore", avatar: "LW", content: "Used the free resume kit to get started, loved it so much I bought the full system. Absolutely premium quality.", rating: 5, product: "Resume Pro System" },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Loved by <span className="gradient-text">builders worldwide</span>
          </h2>
          <p className="text-muted-foreground text-lg">Real people. Real results. Real reviews.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6 text-muted-foreground">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
