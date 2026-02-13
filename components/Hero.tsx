'use client'

import Image from 'next/image'
import { Parallax } from './Parallax'
import { ScrollAnimation } from './ScrollAnimation'

export function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center">
      {/* Header background image with gradient overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/header-gradient.jpg"
          alt="Vintage background"
          fill
          className="object-cover opacity-20"
          priority
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-secondary/20" />

        {/* Decorative animated elements */}
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full opacity-15 bg-primary mix-blend-multiply filter blur-3xl animate-float" />
        <div className="absolute top-40 right-10 w-80 h-80 rounded-full opacity-15 bg-secondary mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-10 left-1/3 w-80 h-80 rounded-full opacity-15 bg-accent mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        {/* Main heading */}
        <ScrollAnimation animation="fadeInUp" delay={0}>
          <h1 className="text-6xl md:text-7xl font-bodoni font-bold text-foreground mb-6 leading-tight">
            <span className="text-primary">Curated</span> Vintage<br />
            <span className="text-accent">Prestige</span>
          </h1>
        </ScrollAnimation>

        {/* Subheading */}
        <ScrollAnimation animation="fadeInUp" delay={200} className="max-w-2xl mx-auto">
          <p className="text-lg md:text-2xl text-foreground/80 font-lora mb-8 leading-relaxed">
            Step into a world of exquisite interior decor and vintage art. From Lagos to LA, discover pieces that tell stories and transform spaces.
          </p>
        </ScrollAnimation>

        {/* CTA Buttons */}
        <ScrollAnimation animation="fadeInUp" delay={400} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bodoni text-lg font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
            Explore Collection
          </button>
          <button className="px-8 py-4 border-2 border-accent text-accent font-bodoni text-lg font-bold hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-105">
            View Gallery
          </button>
        </ScrollAnimation>

        {/* Decorative line */}
        <ScrollAnimation animation="scaleIn" delay={600} className="mt-16">
          <div className="flex justify-center items-center gap-4">
            <div className="w-12 h-1 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-sm font-bodoni tracking-widest text-foreground/60">SINCE 2020</span>
            <div className="w-12 h-1 bg-gradient-to-l from-transparent to-primary" />
          </div>
        </ScrollAnimation>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs font-bodoni tracking-widest text-foreground/60">SCROLL</span>
          <svg
            className="w-5 h-5 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
