"use client"

import { useEffect, useRef, useState } from "react"

const attendees = ["Faculty Members", "Research Scholars", "PG Students", "Industry Professionals"]

export default function WhoCanAttend() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-background-secondary">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-12 opacity-0 ${visible ? "animate-fade-up" : ""}`}
        >
          Who Can Attend
        </h2>

        <div className={`flex flex-wrap justify-center gap-4 opacity-0 ${visible ? "animate-fade-up stagger-1" : ""}`}>
          {attendees.map((item, index) => (
            <span
              key={index}
              className="px-6 py-3 bg-card border border-card-border rounded-full text-foreground font-medium transition-all duration-200 hover:border-accent"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
