'use client'

import { ScrollAnimation } from './ScrollAnimation'

interface VideoShowcaseItem {
  id: string
  title: string
  description: string
  videoUrl: string
  color: string
}

const videoShowcaseItems: VideoShowcaseItem[] = [
  {
    id: '1',
    title: 'Vintage Styling with Déesse',
    description: 'Curated home details and styling inspiration',
    videoUrl: 'https://www.instagram.com/reel/DTwYKveiB2G/embed',
    color: 'from-primary',
  },
  {
    id: '2',
    title: 'Vintage Vault Collections',
    description: 'Explore our flagship curated pieces',
    videoUrl: 'https://www.instagram.com/reel/DTWHf4NjGK6/embed',
    color: 'from-secondary',
  },
  {
    id: '3',
    title: 'Home Design Inspiration',
    description: 'The heritage and stories behind each piece',
    videoUrl: 'https://www.instagram.com/reel/DTHwdItiAJZ/embed',
    color: 'from-accent',
  },
]

export function VideoShowcase() {
  return (
    <section className="py-24 bg-gradient-to-b from-muted via-background to-muted relative overflow-hidden">
      {/* Decorative parallax elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-primary mix-blend-multiply filter blur-3xl animate-parallaxFloat" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-accent mix-blend-multiply filter blur-3xl animate-parallaxFloat" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <ScrollAnimation animation="fadeInUp" className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bodoni font-bold text-foreground mb-4">
            Immersive <span className="text-primary">Experiences</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Watch our curated pieces come to life through carefully crafted visual narratives
          </p>
        </ScrollAnimation>

        {/* Video grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {videoShowcaseItems.map((item, index) => (
            <ScrollAnimation
              key={item.id}
              animation="slideInLeft"
              delay={index * 150}
              className="h-full"
            >
              <div className="group relative h-80 rounded overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} to-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20`} />

                {/* Video iframe container */}
                <div className="absolute inset-0 overflow-hidden bg-foreground/5">
                  <iframe
                    width="100%"
                    height="100%"
                    src={item.videoUrl}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 z-30">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white text-2xl font-bodoni font-bold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/80 text-sm mb-4">
                      {item.description}
                    </p>
                    <button className="text-primary font-bodoni font-bold text-sm hover:text-primary/80 transition-colors flex items-center gap-2">
                      Watch Now →
                    </button>
                  </div>
                </div>

                {/* Play button indicator */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-primary/80 backdrop-blur flex items-center justify-center">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Featured video section */}
        <ScrollAnimation animation="fadeInUp" delay={600} className="mt-24">
          <div className="relative h-96 md:h-[32rem] rounded overflow-hidden shadow-3xl group">
            {/* Instagram Embed */}
            <iframe
              src="https://www.instagram.com/reel/DTHplUAjHCR/embed"
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              allowtransparency="true"
              className="w-full h-full group-hover:scale-105 transition-transform duration-700"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent flex items-end p-8 pointer-events-none">
              <div className="max-w-xl">
                <h3 className="text-white text-4xl font-bodoni font-bold mb-2">
                  The Vintage Vault Experience
                </h3>
                <p className="text-white/80 text-lg mb-6">
                  A visual journey through our most curated pieces and the stories they carry
                </p>
                <button className="pointer-events-auto px-8 py-3 bg-primary text-white font-bodoni font-bold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                  Explore Full Collection
                </button>
              </div>
            </div>

            {/* Accent corners */}
            <div className="absolute top-4 right-4 w-1 h-16 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-4 left-4 w-16 h-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
