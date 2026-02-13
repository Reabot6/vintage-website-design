'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ScrollAnimation } from './ScrollAnimation'

export function FounderSection() {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-background via-white to-muted">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <ScrollAnimation delay={0}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Meet the Curator
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          </div>
        </ScrollAnimation>

        {/* Founder content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* 3D Flip Card - 180 degree toggle flip */}
          <ScrollAnimation delay={100} direction="left">
            <div
              className="relative h-96 md:h-[500px] cursor-pointer perspective group"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {/* 3D Container */}
              <div 
                className="relative w-full h-full transition-transform duration-700"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Front side - Déesse image */}
                <div
                  className="absolute w-full h-full rounded-lg overflow-hidden shadow-xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zUBjJ3mtkMmqv3VLwuIlCQEjuwyugI.png"
                    alt="Déesse, founder of @4thevintagevault"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white text-sm font-bodoni">Click to reveal the story</p>
                  </div>
                </div>

                {/* Back side - Déesse curator image with text */}
                <div
                  className="absolute w-full h-full rounded-lg overflow-hidden shadow-xl"
                  style={{ 
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-PZq5iaXFlAW9y609qMOmsG4xiRDukG.png"
                    alt="Déesse, founder and creative curator"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent text-white">
                    <h3 className="text-3xl font-bodoni font-bold mb-1">Déesse</h3>
                    <p className="text-lg font-semibold mb-3 text-primary">Founder & Creative Curator</p>
                    <p className="text-sm leading-relaxed mb-4 text-white/90">
                      Curating exquisite vintage treasures from around the world. Each piece carefully selected to inspire, transform, and celebrate timeless elegance.
                    </p>
                    <div className="flex gap-3">
                      <span className="text-2xl">🌍</span>
                      <span className="text-2xl">🎨</span>
                      <span className="text-2xl">✨</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating label indicator */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-bodoni text-foreground/60">
                {isFlipped ? 'Click to view photo' : 'Click to explore'}
              </div>
            </div>
          </ScrollAnimation>

          {/* Bio */}
          <ScrollAnimation delay={200} direction="right">
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Déesse</h3>
                <p className="text-primary font-semibold text-lg">Founder & Creative Curator</p>
              </div>

              <p className="text-foreground/80 leading-relaxed text-lg">
                A digital creator and passionate curator with an eye for timeless pieces. Déesse founded <span className="font-semibold text-primary">@4thevintagevault</span> to bring the world's most exquisite vintage furnishings and art to collectors everywhere.
              </p>

              <p className="text-foreground/80 leading-relaxed text-lg">
                With a mission to celebrate architectural elegance and vintage prestige, each piece in our collection is handpicked to tell a story—from Lagos to LA, curating experiences that transform spaces into galleries of personal expression.
              </p>

              <div className="pt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌍</span>
                  <div>
                    <p className="font-semibold text-foreground">Global Curator</p>
                    <p className="text-sm text-foreground/70">Sourcing vintage treasures from around the world</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🎨</span>
                  <div>
                    <p className="font-semibold text-foreground">Digital Creator</p>
                    <p className="text-sm text-foreground/70">Space thinker documenting curated experiences</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✨</span>
                  <div>
                    <p className="font-semibold text-foreground">Quality Focused</p>
                    <p className="text-sm text-foreground/70">Delivering only the finest vintage pieces</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-6">
                <button className="px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg transform hover:-translate-y-1">
                  Follow @4thevintagevault
                </button>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
