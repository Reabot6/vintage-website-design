'use client'

import { useState } from 'react'
import { ScrollAnimation } from './ScrollAnimation'

interface FeaturedPiece {
  id: string
  title: string
  artist: string
  year: string
  price: string
  image: string
  description: string
}

const featuredPieces: FeaturedPiece[] = [
  {
    id: '1',
    title: 'Ribbed Velvet Statement Chair',
    artist: '@4thevintagevault',
    year: '1960s',
    price: '$2,450',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dztC5Pu4Gu5HXBcRWs4YekR0uHW3ry.png',
    description: 'Stunning ribbed velvet chair in warm ochre tones with sculptural frame, a true statement piece for mid-century modern enthusiasts.',
  },
  {
    id: '2',
    title: 'Luxury Decorative Pillows Set',
    artist: '@4thevintagevault',
    year: '1970s',
    price: '$1,890',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-RjVRXHbsXdJzxhSLCoL7DmFHfbF8V5.png',
    description: 'Hand-curated collection of vintage luxury pillows with rich textures and golden accents, elevating any vintage interior.',
  },
]

export function FeaturedSection() {
  const [selectedPiece, setSelectedPiece] = useState(0)

  return (
    <section className="py-24 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden">
      {/* Decorative accents */}
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full opacity-5 bg-primary mix-blend-multiply filter blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollAnimation animation="fadeInUp" className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bodoni font-bold text-foreground mb-4">
            Treasures of the <span className="text-primary">Month</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Handpicked pieces that embody elegance, history, and artistic excellence
          </p>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
          {/* Featured image carousel */}
          <ScrollAnimation animation="slideInLeft" className="relative">
            <div className="aspect-square rounded-none overflow-hidden relative group">
              {/* Main image */}
              <div className="absolute inset-0">
                <img
                  src={featuredPieces[selectedPiece].image}
                  alt={featuredPieces[selectedPiece].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-1 h-20 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-0 right-0 w-1 h-20 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 w-20 h-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 right-0 w-20 h-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Thumbnail navigation */}
            <div className="flex gap-4 mt-6">
              {featuredPieces.map((piece, index) => (
                <button
                  key={piece.id}
                  onClick={() => setSelectedPiece(index)}
                  className={`w-20 h-20 rounded overflow-hidden border-2 transition-all duration-300 transform hover:scale-110 ${
                    selectedPiece === index
                      ? 'border-primary scale-105'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <img
                    src={piece.image}
                    alt={piece.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </ScrollAnimation>

          {/* Featured details */}
          <ScrollAnimation animation="slideInRight" className="space-y-8">
            {/* Piece details */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="text-sm font-bodoni text-primary uppercase tracking-widest font-bold">
                  Featured
                </span>
                <span className="text-sm font-bodoni text-foreground/60 uppercase tracking-widest">
                  {featuredPieces[selectedPiece].year}
                </span>
              </div>

              <h3 className="text-4xl font-bodoni font-bold text-foreground leading-tight">
                {featuredPieces[selectedPiece].title}
              </h3>

              <p className="text-foreground/70 text-lg leading-relaxed">
                By <span className="font-bold text-foreground">{featuredPieces[selectedPiece].artist}</span>
              </p>

              <p className="text-foreground/80 leading-relaxed">
                {featuredPieces[selectedPiece].description}
              </p>

              {/* Price */}
              <div className="pt-4 border-t border-border">
                <p className="text-3xl font-bodoni font-bold text-primary">
                  {featuredPieces[selectedPiece].price}
                </p>
              </div>
            </div>

            {/* Details list */}
            <div className="grid grid-cols-2 gap-6 py-6 border-y border-border">
              <div>
                <p className="text-xs font-bodoni uppercase tracking-widest text-foreground/60 mb-2">
                  Condition
                </p>
                <p className="text-foreground font-semibold">Excellent</p>
              </div>
              <div>
                <p className="text-xs font-bodoni uppercase tracking-widest text-foreground/60 mb-2">
                  Origin
                </p>
                <p className="text-foreground font-semibold">Europe</p>
              </div>
              <div>
                <p className="text-xs font-bodoni uppercase tracking-widest text-foreground/60 mb-2">
                  Materials
                </p>
                <p className="text-foreground font-semibold">Brass & Velvet</p>
              </div>
              <div>
                <p className="text-xs font-bodoni uppercase tracking-widest text-foreground/60 mb-2">
                  Availability
                </p>
                <p className="text-foreground font-semibold">In Stock</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-4">
              <button className="flex-1 px-8 py-4 bg-primary text-white font-bodoni font-bold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                Add to Cart
              </button>
              <button className="px-6 py-4 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300 transform hover:scale-105">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                </svg>
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-primary" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-foreground/70">(127 reviews)</span>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
