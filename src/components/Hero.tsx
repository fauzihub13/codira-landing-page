"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, Smartphone, Database, Cpu } from "lucide-react";

function HeroIllustration() {
  return (
    <div className="relative h-[400px] w-full lg:h-[520px]">
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {/* Glass circle background */}
        <circle cx="250" cy="250" r="200" fill="url(#glassGrad)" opacity="0.15" />
        <circle cx="250" cy="250" r="200" stroke="url(#glassStroke)" strokeWidth="1.5" opacity="0.3" />

        {/* Floating code window */}
        <rect x="120" y="100" width="260" height="180" rx="12" fill="#ffffff" fillOpacity="0.9" />
        <rect x="120" y="100" width="260" height="180" rx="12" stroke="#293681" strokeWidth="1" strokeOpacity="0.15" />

        {/* Title bar */}
        <rect x="120" y="100" width="260" height="32" rx="12" fill="#293681" fillOpacity="0.08" />
        <circle cx="140" cy="116" r="5" fill="#ff5f57" />
        <circle cx="156" cy="116" r="5" fill="#febc2e" />
        <circle cx="172" cy="116" r="5" fill="#28c840" />

        {/* Code lines */}
        <rect x="140" y="148" width="80" height="8" rx="4" fill="#293681" fillOpacity="0.25" />
        <rect x="140" y="168" width="120" height="8" rx="4" fill="#293681" fillOpacity="0.18" />
        <rect x="160" y="188" width="100" height="8" rx="4" fill="#4a5aad" fillOpacity="0.2" />
        <rect x="160" y="208" width="140" height="8" rx="4" fill="#4a5aad" fillOpacity="0.15" />
        <rect x="160" y="228" width="60" height="8" rx="4" fill="#293681" fillOpacity="0.25" />
        <rect x="140" y="248" width="90" height="8" rx="4" fill="#293681" fillOpacity="0.2" />

        {/* Cursor blink */}
        <rect x="240" y="248" width="2" height="10" rx="1" fill="#293681" fillOpacity="0.6">
          <animate attributeName="opacity" values="0.6;0;0.6" dur="1.2s" repeatCount="indefinite" />
        </rect>

        {/* Floating elements - phone */}
        <g transform="translate(380, 180)">
          <rect x="0" y="0" width="70" height="120" rx="12" fill="#ffffff" fillOpacity="0.95" />
          <rect x="0" y="0" width="70" height="120" rx="12" stroke="#293681" strokeWidth="1" strokeOpacity="0.12" />
          <rect x="5" y="20" width="60" height="85" rx="4" fill="#293681" fillOpacity="0.06" />
          <circle cx="35" cy="14" r="3" fill="#293681" fillOpacity="0.2" />

          {/* Mini app bars */}
          <rect x="10" y="26" width="50" height="6" rx="3" fill="#293681" fillOpacity="0.2" />
          <rect x="10" y="38" width="35" height="4" rx="2" fill="#293681" fillOpacity="0.1" />
          <rect x="10" y="48" width="50" height="30" rx="4" fill="#4a5aad" fillOpacity="0.1" />
          <rect x="10" y="84" width="50" height="5" rx="2.5" fill="#293681" fillOpacity="0.15" />
        </g>

        {/* Floating elements - database */}
        <g transform="translate(40, 280)">
          <ellipse cx="35" cy="15" rx="30" ry="10" fill="#293681" fillOpacity="0.12" />
          <rect x="5" y="15" width="60" height="40" fill="#293681" fillOpacity="0.12" />
          <ellipse cx="35" cy="55" rx="30" ry="10" fill="#293681" fillOpacity="0.12" />
          <ellipse cx="35" cy="35" rx="30" ry="10" fill="#ffffff" fillOpacity="0.4" />
          <path d="M5 25 C5 25 35 35 65 25" stroke="#293681" strokeWidth="0.8" strokeOpacity="0.15" fill="none" />
          <path d="M5 35 C5 35 35 45 65 35" stroke="#293681" strokeWidth="0.8" strokeOpacity="0.15" fill="none" />
        </g>

        {/* Floating dots */}
        <circle cx="420" cy="340" r="4" fill="#293681" fillOpacity="0.15">
          <animate attributeName="cy" values="340;330;340" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="440" cy="310" r="3" fill="#4a5aad" fillOpacity="0.2">
          <animate attributeName="cy" values="310;320;310" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="80" cy="140" r="3" fill="#293681" fillOpacity="0.12">
          <animate attributeName="cy" values="140;150;140" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="350" cy="400" r="5" fill="#293681" fillOpacity="0.1">
          <animate attributeName="cy" values="400;388;400" dur="4.5s" repeatCount="indefinite" />
        </circle>

        {/* Connection lines */}
        <line x1="180" y1="280" x2="380" y2="240" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />
        <line x1="180" y1="280" x2="75" y2="320" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />

        {/* Glow ring */}
        <circle cx="250" cy="250" r="200" stroke="url(#glowGrad)" strokeWidth="2" fill="none" opacity="0.2">
          <animate attributeName="r" values="195;205;195" dur="6s" repeatCount="indefinite" />
        </circle>

        <defs>
          <linearGradient id="glassGrad" x1="50" y1="50" x2="450" y2="450">
            <stop offset="0%" stopColor="#293681" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#4a5aad" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="glassStroke" x1="50" y1="50" x2="450" y2="450">
            <stop offset="0%" stopColor="#293681" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4a5aad" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#293681" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#4a5aad" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="glowGrad" x1="50" y1="50" x2="450" y2="450">
            <stop offset="0%" stopColor="#293681" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#4a5aad" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#293681" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-dvh flex items-center overflow-hidden bg-gradient-to-br from-primary/8 via-background to-background"
    >
      {/* Glossy blur spots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute top-1/3 -left-40 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[120px]" />
        <div className="absolute -bottom-20 right-1/4 h-[350px] w-[350px] rounded-full bg-primary/6 blur-[80px]" />
        <div className="absolute top-20 left-1/3 h-[200px] w-[200px] rounded-full bg-accent/5 blur-[60px]" />
        {/* Glossy reflection */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
                <Code2 className="h-3.5 w-3.5" />
                Jasa Coding & Software Development
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-8 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-heading"
            >
              Solusi Coding & Software untuk{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Bisnis Anda
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl"
            >
              Kami membantu bisnis Anda tumbuh dengan solusi teknologi terdepan.
              Dari website profesional hingga aplikasi mobile inovatif.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-sm font-semibold text-primary-foreground transition-all hover:bg-accent hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg shadow-primary/20"
              >
                Konsultasi Gratis
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-white/80 backdrop-blur-sm px-8 text-sm font-semibold text-foreground transition-all hover:bg-white hover:border-primary/20 cursor-pointer"
              >
                Lihat Layanan
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-16 grid grid-cols-3 gap-8 border-t border-border pt-8"
            >
              <div>
                <p className="text-2xl font-bold text-foreground font-heading">50+</p>
                <p className="mt-1 text-sm text-muted-foreground">Proyek Selesai</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground font-heading">30+</p>
                <p className="mt-1 text-sm text-muted-foreground">Klien Puas</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground font-heading">5+</p>
                <p className="mt-1 text-sm text-muted-foreground">Tahun Pengalaman</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
