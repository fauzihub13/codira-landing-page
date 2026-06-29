"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import content from "@/data/content.json";

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
}

const portfolio = content.portfolio as PortfolioItem[];

const categoryColors: Record<string, string> = {
  Website: "bg-primary/10 text-primary",
  "Mobile App": "bg-emerald-50 text-emerald-600",
  Automation: "bg-amber-50 text-amber-600",
  "Data Scraping": "bg-violet-50 text-violet-600",
};

const categoryIcons: Record<string, string> = {
  Website: "🌐",
  "Mobile App": "📱",
  Automation: "⚡",
  "Data Scraping": "🗄️",
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 lg:py-32 bg-muted/30 overflow-hidden">
      {/* Glossy blur spots */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-1/4 h-[350px] w-[350px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute bottom-10 right-1/4 h-[300px] w-[300px] rounded-full bg-accent/4 blur-[90px]" />
        <div className="absolute top-1/2 -left-20 h-[200px] w-[200px] rounded-full bg-primary/3 blur-[70px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-sm font-medium text-primary">
            Portfolio
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-heading">
            Proyek yang Telah Kami Kerjakan
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Berikut adalah beberapa contoh proyek yang telah berhasil kami
            selesaikan untuk klien kami.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/8"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/8 to-accent/10" />
                {/* Glossy overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl scale-150" />
                    <span className="relative text-5xl font-bold text-primary/25 font-heading">
                      {item.title.charAt(0)}
                    </span>
                  </div>
                </div>
                {/* Bottom fade */}
                <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-white to-transparent" />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                      categoryColors[item.category] || "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.category}
                  </span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-foreground font-heading">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
