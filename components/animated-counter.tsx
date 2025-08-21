"use client"

import { useEffect, useState, useRef } from "react"

interface AnimatedCounterProps {
  value: number
  duration?: number
  decimals?: number
  suffix?: string
  className?: string
}

export function AnimatedCounter({
  value,
  duration = 1000,
  decimals = 2,
  suffix = "",
  className = "",
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true

    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!mountedRef.current) return

      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = value * easeOutQuart

      setDisplayValue(currentValue)

      if (progress < 1 && mountedRef.current) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    if (typeof value === "number" && !isNaN(value)) {
      animationFrame = requestAnimationFrame(animate)
    } else {
      setDisplayValue(0)
    }

    return () => {
      mountedRef.current = false
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [value, duration])

  useEffect(() => {
    return () => {
      mountedRef.current = false
    }
  }, [])

  return (
    <span className={className}>
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  )
}
