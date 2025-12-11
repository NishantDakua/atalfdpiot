"use client"

import { useEffect, useRef, useState } from "react"

const steps = [
  { step: "1", title: "Visit Portal", description: "https://atalacademy.aicte.gov.in/login" },
  { step: "2", title: "Create Account / Log In", description: "Register or sign in to your account" },
  { step: "3", title: "Navigate", description: "Go to Workshops → FDPs" },
  { step: "4", title: "Search Programme", description: '"Salesforce Integration with IoT & Fog Computing"' },
  { step: "5", title: "Application No.", description: "1743157152" },
  { step: "6", title: "Apply", description: "Click Apply to submit your application" },
]

export default function Registration() {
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
      <div className="max-w-5xl mx-auto">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-bold text-foreground text-center mb-4 sm:mb-6 opacity-0 ${visible ? "animate-fade-up" : ""}`}
        >
          Registration Guide
        </h2>

        <p
          className={`text-center text-sm sm:text-base text-foreground-muted mb-8 sm:mb-12 md:mb-16 px-4 opacity-0 ${visible ? "animate-fade-up stagger-1" : ""}`}
        >
          Follow these steps to register for the programme
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {steps.map((item, index) => (
            <div
              key={index}
              className={`p-6 bg-card border border-card-border rounded-lg opacity-0 ${visible ? `animate-slide-up stagger-${index + 1}` : ""}`}
            >
              <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center mb-4">
                <span className="text-white font-bold">{item.step}</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-foreground-muted text-sm break-all">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Important Dates */}
        <div
          className={`flex flex-col sm:flex-row justify-center gap-6 text-center opacity-0 ${visible ? "animate-fade-up stagger-6" : ""}`}
        >
          <div className="p-6 bg-card border border-card-border rounded-lg">
            <p className="text-foreground-muted text-sm mb-1">Last Date to Apply</p>
            <p className="text-xl font-bold text-foreground">10 December 2025</p>
          </div>
          <div className="p-6 bg-card border border-card-border rounded-lg">
            <p className="text-foreground-muted text-sm mb-1">Confirmation Date</p>
            <p className="text-xl font-bold text-foreground">12 December 2025</p>
          </div>
        </div>
      </div>
    </section>
  )
}
