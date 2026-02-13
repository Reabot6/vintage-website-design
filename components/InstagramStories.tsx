'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface Story {
  id: string
  title: string
  emoji: string
  color: string
  items: Array<{
    id: string
    type: 'image' | 'video'
    src: string
    caption: string
  }>
}

const stories: Story[] = [
  {
    id: 'furniture',
    title: 'Furniture',
    emoji: '🪑',
    color: 'from-amber-500 to-orange-500',
    items: [
      { id: '1', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dztC5Pu4Gu5HXBcRWs4YekR0uHW3ry.png', caption: 'Ribbed Velvet Chairs' },
      { id: '2', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-962U9a2dZGwwOB5V09VlVnlywsHlME.png', caption: 'Modern Green Lounge' },
    ],
  },
  {
    id: 'decor',
    title: 'Decor',
    emoji: '🏛️',
    color: 'from-emerald-500 to-teal-500',
    items: [
      { id: '1', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dztC5Pu4Gu5HXBcRWs4YekR0uHW3ry.png', caption: 'Vintage Styled Shelf' },
      { id: '2', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-RjVRXHbsXdJzxhSLCoL7DmFHfbF8V5.png', caption: 'Luxury Decorative Items' },
    ],
  },
  {
    id: 'art',
    title: 'Art',
    emoji: '🎨',
    color: 'from-red-500 to-pink-500',
    items: [
      { id: '1', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-962U9a2dZGwwOB5V09VlVnlywsHlME.png', caption: 'Inspirational Wall Art' },
      { id: '2', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hYGxxleJUfkdja0r75rbWcz1mNwrBm.png', caption: 'Gallery Installations' },
    ],
  },
  {
    id: 'accessories',
    title: 'Accessories',
    emoji: '✨',
    color: 'from-purple-500 to-pink-500',
    items: [
      { id: '1', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-RjVRXHbsXdJzxhSLCoL7DmFHfbF8V5.png', caption: 'Luxury Decorative Pieces' },
      { id: '2', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dztC5Pu4Gu5HXBcRWs4YekR0uHW3ry.png', caption: 'Curated Collections' },
    ],
  },
  {
    id: 'vintage',
    title: 'Vintage',
    emoji: '🕰️',
    color: 'from-cyan-500 to-blue-500',
    items: [
      { id: '1', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hYGxxleJUfkdja0r75rbWcz1mNwrBm.png', caption: 'Classic Vintage Pieces' },
      { id: '2', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-962U9a2dZGwwOB5V09VlVnlywsHlME.png', caption: 'Timeless Treasures' },
    ],
  },
  {
    id: 'curated',
    title: 'Curated',
    emoji: '💎',
    color: 'from-indigo-500 to-purple-500',
    items: [
      { id: '1', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-RjVRXHbsXdJzxhSLCoL7DmFHfbF8V5.png', caption: 'Hand-picked Collections' },
      { id: '2', type: 'image', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dztC5Pu4Gu5HXBcRWs4YekR0uHW3ry.png', caption: 'Premium Selection' },
    ],
  },
]

export function InstagramStories() {
  const [selectedStory, setSelectedStory] = useState<string | null>(null)
  const [currentItemIndex, setCurrentItemIndex] = useState(0)

  const handleStoryClick = (storyId: string) => {
    setSelectedStory(storyId)
    setCurrentItemIndex(0)
  }

  const handleClose = () => {
    setSelectedStory(null)
    setCurrentItemIndex(0)
  }

  const handleNext = () => {
    if (selectedStory) {
      const story = stories.find(s => s.id === selectedStory)
      if (story && currentItemIndex < story.items.length - 1) {
        setCurrentItemIndex(currentItemIndex + 1)
      } else {
        handleClose()
      }
    }
  }

  const handlePrev = () => {
    if (currentItemIndex > 0) {
      setCurrentItemIndex(currentItemIndex - 1)
    }
  }

  const activeStory = stories.find(s => s.id === selectedStory)
  const currentItem = activeStory?.items[currentItemIndex]

  return (
    <>
      {/* Stories Container */}
      <div className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10 animate-fadeInDown">
          <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-foreground mb-3">
            Explore Our Collections
          </h2>
          <p className="text-lg text-foreground/70 font-lora">
            Click on any circle to see our curated vintage collections
          </p>
        </div>

        {/* Story circles - horizontal scrollable on mobile, grid on desktop */}
        <div className="flex justify-center items-center gap-4 md:gap-6 flex-wrap">
          {stories.map((story, index) => (
            <button
              key={story.id}
              onClick={() => handleStoryClick(story.id)}
              className="group relative flex flex-col items-center gap-2 transition-transform duration-300 hover:scale-110"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              {/* Circle with gradient background */}
              <div
                className={`w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br ${story.color} shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center text-4xl md:text-5xl cursor-pointer relative overflow-hidden`}
              >
                {/* Animated ring border */}
                <div className="absolute inset-0 rounded-full border-2 border-white/30 group-hover:border-white/50 transition-colors" />
                
                {/* Content */}
                <span className="relative z-10 drop-shadow-lg">{story.emoji}</span>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all rounded-full" />
              </div>

              {/* Label */}
              <span className="text-foreground font-bodoni font-semibold text-center text-xs md:text-sm max-w-20">
                {story.title}
              </span>

              {/* View indicator */}
              <div className="text-xs text-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity">
                {story.items.length}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Expanded Story Modal */}
      {selectedStory && activeStory && currentItem && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 text-white hover:bg-white/20 p-2 rounded-full transition-colors z-50 hover:scale-110"
          >
            <X size={28} />
          </button>

          {/* Main content area */}
          <div className="relative w-full max-w-2xl aspect-[9/16] bg-black rounded-3xl overflow-hidden flex items-center justify-center shadow-2xl">
            {/* Progress bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 z-40">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${((currentItemIndex + 1) / activeStory.items.length) * 100}%` }}
              />
            </div>

            {/* Content */}
            {currentItem.type === 'image' ? (
              <div className="relative w-full h-full">
                <Image
                  src={currentItem.src}
                  alt={currentItem.caption}
                  fill
                  className="object-cover"
                  priority
                />
                {/* Caption overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6">
                  <p className="text-white text-base md:text-lg font-lora font-semibold">{currentItem.caption}</p>
                </div>
              </div>
            ) : (
              <iframe
                width="100%"
                height="100%"
                src={currentItem.src}
                title={currentItem.caption}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0"
              />
            )}

            {/* Navigation buttons */}
            {currentItemIndex > 0 && (
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 p-3 rounded-full transition-all z-40 hover:scale-110"
              >
                <ChevronLeft size={32} />
              </button>
            )}

            {currentItemIndex < activeStory.items.length - 1 && (
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 p-3 rounded-full transition-all z-40 hover:scale-110"
              >
                <ChevronRight size={32} />
              </button>
            )}

            {/* Story header info */}
            <div className="absolute top-6 left-6 text-white z-40 flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${activeStory.color} flex items-center justify-center text-2xl shadow-lg`}>
                {activeStory.emoji}
              </div>
              <div>
                <p className="font-bodoni font-bold text-base">{activeStory.title}</p>
                <p className="text-xs text-white/70">{currentItemIndex + 1} of {activeStory.items.length}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
