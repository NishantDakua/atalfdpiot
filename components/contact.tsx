"use client"

import { useEffect, useRef, useState } from "react"
import { Phone } from "lucide-react"

const contacts = [
  { name: "Dr. Jaya Gupta", phone: "+91 94046 39586" },
  { name: "Prof. Viki Patil", phone: "+91 86918 92111" },
]

export default function Contact() {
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
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-8 sm:mb-12 opacity-0 ${visible ? "animate-fade-up" : ""}`}
        >
          Contact Us
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className={`p-4 sm:p-6 bg-card border border-card-border rounded-lg opacity-0 ${visible ? `animate-slide-up stagger-${index + 1}` : ""}`}
            >
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{contact.name}</h3>
              <div className="flex items-center justify-center gap-2 text-foreground-muted text-sm sm:text-base">
                <Phone className="w-4 h-4" />
                <span>{contact.phone}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
