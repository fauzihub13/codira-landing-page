"use client";

import { motion } from "framer-motion";
import { Globe, Smartphone, Database, Zap, ArrowRight } from "lucide-react";
import type { Service } from "./Services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  smartphone: Smartphone,
  database: Database,
  zap: Zap,
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Globe;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl border border-border bg-white p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="mt-6 text-lg font-semibold text-foreground font-heading">
        {service.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {service.description}
      </p>

      <a
        href="#contact"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all hover:text-accent group-hover:gap-2.5 cursor-pointer"
      >
        Pelajari
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </a>
    </motion.div>
  );
}
