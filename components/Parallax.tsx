'use client'

import { useEffect, useRef, useState } from 'react'

interface ParallaxProps {
  children: React.ReactNode
  speed?: number
  className?: string
}

export function Parallax({ children, speed = 0.5, className = '' }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const elementPosition = ref.current.getBoundingClientRect().top
        const scrollPosition = window.innerHeight - elementPosition
        setOffset(scrollPosition * speed * 0.1)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return (
    <div
      ref={ref}
      style={{ transform: `translateY(${offset}px)` }}
      className={className}
    >
      {children}
    </div>
  )
}
