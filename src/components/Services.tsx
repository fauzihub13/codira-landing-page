"use client";

import { motion } from "framer-motion";
import content from "@/data/content.json";
import ServiceCard from "./ServiceCard";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const services = content.services as Service[];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-background overflow-hidden">
      {/* Glossy blur spots */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 h-[300px] w-[300px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-[250px] w-[250px] rounded-full bg-accent/4 blur-[80px]" />
        <div className="absolute top-1/2 -right-20 h-[200px] w-[200px] rounded-full bg-primary/3 blur-[60px]" />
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
            Layanan Kami
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-heading">
            Solusi Lengkap untuk Kebutuhan Digital Anda
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Kami menyediakan berbagai layanan pengembangan software untuk membantu
            bisnis Anda berkembang di era digital.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
