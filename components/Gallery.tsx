'use client'

import { useState } from 'react'
import { ScrollAnimation } from './ScrollAnimation'
import { ShoppingCart } from 'lucide-react'

interface GalleryItem {
  id: string
  title: string
  category: string
  price: number
  image: string
  color: string
}

interface GalleryProps {
  onAddToCart?: (itemId: string, title: string, price: number) => void
}

// Real images from @4thevintagevault Instagram
const galleryItems: GalleryItem[] = [
  {
    id: '1',
    title: 'Vintage Red Velvet Chair',
    category: 'Furniture',
    price: 890,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hYGxxleJUfkdja0r75rbWcz1mNwrBm.png',
    color: 'bg-secondary/10',
  },
  {
    id: '2',
    title: 'Golden Mandala Wall Art',
    category: 'Art',
    price: 340,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hYGxxleJUfkdja0r75rbWcz1mNwrBm.png',
    color: 'bg-primary/10',
  },
  {
    id: '3',
    title: 'Wooden Pedestal Table',
    category: 'Furniture',
    price: 520,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hYGxxleJUfkdja0r75rbWcz1mNwrBm.png',
    color: 'bg-accent/10',
  },
  {
    id: '4',
    title: 'Geometric Pattern Art',
    category: 'Art',
    price: 750,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dztC5Pu4Gu5HXBcRWs4YekR0uHW3ry.png',
    color: 'bg-primary/10',
  },
  {
    id: '5',
    title: 'Vintage Illustrated Decor',
    category: 'Decor',
    price: 280,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dztC5Pu4Gu5HXBcRWs4YekR0uHW3ry.png',
    color: 'bg-yellow-100/20',
  },
  {
    id: '6',
    title: 'Ribbed Velvet Chair - Ochre',
    category: 'Furniture',
    price: 1200,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dztC5Pu4Gu5HXBcRWs4YekR0uHW3ry.png',
    color: 'bg-secondary/10',
  },
  {
    id: '7',
    title: 'Modern Green Lounge Chair',
    category: 'Furniture',
    price: 680,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-962U9a2dZGwwOB5V09VlVnlywsHlME.png',
    color: 'bg-amber-100/20',
  },
  {
    id: '8',
    title: 'Inspirational Wall Art',
    category: 'Art',
    price: 420,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-962U9a2dZGwwOB5V09VlVnlywsHlME.png',
    color: 'bg-accent/10',
  },
  {
    id: '9',
    title: 'Luxury Decorative Pillows',
    category: 'Decor',
    price: 890,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-RjVRXHbsXdJzxhSLCoL7DmFHfbF8V5.png',
    color: 'bg-cyan-100/20',
  },
]

export function Gallery({ onAddToCart }: GalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const categories = ['All', 'Furniture', 'Art', 'Decor', 'Accessories']
  const filteredItems = selectedCategory && selectedCategory !== 'All' 
    ? galleryItems.filter(item => item.category === selectedCategory)
    : galleryItems

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative parallax elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 bg-primary mix-blend-multiply filter blur-3xl animate-parallaxFloat" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5 bg-accent mix-blend-multiply filter blur-3xl animate-parallaxFloat" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <ScrollAnimation animation="fadeInUp" className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bodoni font-bold text-foreground mb-4">
            Curated <span className="text-primary">Collection</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Each piece tells a story of artistry, heritage, and timeless elegance. Discover treasures that transform your space.
          </p>
        </ScrollAnimation>

        {/* Category filters */}
        <ScrollAnimation animation="fadeInUp" delay={200} className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category === 'All' ? null : category)}
              className={`px-6 py-2 font-bodoni font-semibold text-sm transition-all duration-300 ${
                (category === 'All' && !selectedCategory) || selectedCategory === category
                  ? 'bg-primary text-white scale-105'
                  : 'bg-muted/50 text-foreground hover:bg-muted border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </ScrollAnimation>

        {/* Gallery grid with scroll animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <ScrollAnimation
              key={item.id}
              animation="slideInLeft"
              delay={index * 100}
              className="h-full"
            >
              <div
                className="relative h-96 group overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Image container with parallax */}
                <div className={`absolute inset-0 transition-all duration-500 ${item.color} ${hoveredId === item.id ? 'animate-parallaxFloat' : ''}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.src = `https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop`
                    }}
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6">
                  <div />
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-primary text-xs font-bodoni tracking-widest font-bold mb-2 block">
                      {item.category.toUpperCase()}
                    </span>
                    <h3 className="text-white text-2xl font-bodoni font-bold mb-3">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-white text-xl font-bodoni font-bold">
                        ${item.price}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onAddToCart?.(item.id, item.title, item.price)
                        }}
                        className="bg-white text-foreground p-2 hover:bg-primary hover:text-white transition-all rounded-lg transform hover:scale-110"
                        title="Add to cart"
                      >
                        <ShoppingCart size={20} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-1 h-12 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 w-12 h-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Load more button */}
        <ScrollAnimation animation="fadeInUp" delay={800} className="text-center mt-16">
          <button className="px-12 py-4 border-2 border-foreground text-foreground font-bodoni font-bold text-lg hover:bg-foreground hover:text-background transition-all duration-300 transform hover:scale-105">
            Load More Treasures
          </button>
        </ScrollAnimation>
      </div>
    </section>
  )
}
