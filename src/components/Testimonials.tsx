"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import content from "@/data/content.json";

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  feedback: string;
  avatar: string;
}

const testimonials = content.testimonials as Testimonial[];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-background overflow-hidden">
      {/* Glossy blur spots */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 right-1/3 h-[300px] w-[300px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 h-[250px] w-[250px] rounded-full bg-accent/4 blur-[80px]" />
        <div className="absolute top-1/2 -right-10 h-[200px] w-[200px] rounded-full bg-primary/3 blur-[60px]" />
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
            Testimoni
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-heading">
            Apa Kata Klien Kami?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Dengarkan pengalaman langsung dari klien yang telah bekerja sama
            dengan kami.
          </p>
        </motion.div>

        <div className="relative mt-16 mx-auto max-w-3xl">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-white/80 backdrop-blur-sm p-8 sm:p-12 min-h-[280px] shadow-xl shadow-primary/5">
            {/* Glossy top edge */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-primary/3 to-transparent pointer-events-none" />

            <Quote className="absolute top-6 left-6 h-10 w-10 text-primary/15" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="relative z-10"
              >
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg italic">
                  &ldquo;{testimonials[current].feedback}&rdquo;
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white font-semibold font-heading shadow-md shadow-primary/20">
                    {testimonials[current].name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground font-heading">
                      {testimonials[current].name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 backdrop-blur-sm text-foreground transition-all hover:bg-white hover:border-primary/30 hover:shadow-md cursor-pointer"
              aria-label="Testimoni sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > current ? 1 : -1);
                    setCurrent(index);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    index === current
                      ? "w-8 bg-gradient-to-r from-primary to-accent"
                      : "w-2 bg-border hover:bg-primary/30"
                  }`}
                  aria-label={`Testimoni ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 backdrop-blur-sm text-foreground transition-all hover:bg-white hover:border-primary/30 hover:shadow-md cursor-pointer"
              aria-label="Testimoni berikutnya"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
