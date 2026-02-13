'use client'

export function ValentineAnnouncement() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-secondary via-accent to-secondary border-b-2 border-accent pt-20">
      {/* Scrolling ticker background */}
      <div className="relative h-12 flex items-center">
        <style>{`
          @keyframes scroll-left {
            0% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }
          
          .ticker {
            display: flex;
            animation: scroll-left 30s linear infinite;
            white-space: nowrap;
            gap: 3rem;
          }
          
          .ticker:hover {
            animation-play-state: paused;
          }
        `}</style>

        {/* Megaphone icon */}
        <div className="absolute left-0 z-10 bg-gradient-to-r from-secondary via-accent to-secondary pl-4 pr-6 h-12 flex items-center">
          <svg className="w-6 h-6 text-white animate-pulse" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
          </svg>
        </div>

        {/* Ticker content */}
        <div className="ticker">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-white font-bodoni text-lg font-bold flex items-center gap-2">
              🎁 Valentine&apos;s Package Available – Save Up To 40% 🎁
            </span>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 h-12 w-32 bg-gradient-to-l from-secondary to-transparent pointer-events-none" />
    </div>
  )
}
