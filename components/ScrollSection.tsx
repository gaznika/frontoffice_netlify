'use client'

import { ReactNode, useRef, useEffect, useState } from 'react'

interface ScrollSectionProps {
  children: ReactNode
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in'
  delay?: 0 | 200 | 400 | 600
  className?: string
}

export default function ScrollSection({ 
  children, 
  animation = 'fade-up',
  delay = 0,
  className = '' 
}: ScrollSectionProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    const currentElement = elementRef.current
    if (currentElement) {
      observer.observe(currentElement)
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement)
      }
    }
  }, [])

  const animationClass = {
    'fade-up': 'animate-fade-in',
    'fade-left': 'animate-fade-in-left', 
    'fade-right': 'animate-fade-in-right',
    'scale-in': 'animate-scale-in'
  }[animation]

  const delayClass = delay > 0 ? `animate-delay-${delay}` : ''

  return (
    <div
      ref={elementRef}
      className={`
        ${isVisible ? animationClass : 'opacity-0'} 
        ${delayClass}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
