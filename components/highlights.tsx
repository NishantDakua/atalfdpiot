"use client"

import { useEffect, useRef, useState } from "react"
import { Award, Users, Mic2, Cloud, Target, Cpu } from "lucide-react"

const highlights = [
  {
    icon: Award,
    title: "Sponsored by AICTE–ATAL",
    description: "Fully funded programme under AICTE Training and Learning Academy",
  },
  {
    icon: Users,
    title: "No Registration Fee",
    description: "Completely free for selected participants",
  },
  {
    icon: Mic2,
    title: "Eminent Speakers from Industries",
    description: "Expert sessions by leading industry professionals and academicians",
  },
  {
    icon: Cloud,
    title: "Edge-to-Cloud Innovations",
    description: "Comprehensive coverage of modern computing paradigms",
  },
  {
    icon: Target,
    title: "Thrust Area: Engineering & Management",
    description: "Aligned with AICTE thrust area requirements",
  },
  {
    icon: Cpu,
    title: "Sub-Thrust: Fog Computing",
    description: "Specialized focus on fog computing technologies",
  },
]

export default function Highlights() {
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
    <section ref={ref} className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-bold text-foreground text-center mb-8 sm:mb-12 md:mb-16 opacity-0 ${visible ? "animate-fade-up" : ""}`}
        >
          Programme Highlights
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className={`group p-6 bg-card border border-card-border rounded-lg transition-all duration-300 hover:shadow-[0_8px_30px_var(--card-shadow)] hover:scale-[1.01] opacity-0 ${visible ? `animate-slide-up stagger-${index + 1}` : ""}`}
            >
              <item.icon className="w-8 h-8 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-foreground-muted text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
