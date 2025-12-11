"use client"

import { useEffect, useRef, useState } from "react"

export default function About() {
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
      <div className="max-w-7xl mx-auto">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-bold text-foreground text-center mb-8 sm:mb-12 md:mb-16 opacity-0 ${visible ? "animate-fade-up" : ""}`}
        >
          About the Programme
        </h2>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-start">
          {/* Left: Description */}
          <div className={`opacity-0 ${visible ? "animate-fade-up stagger-1" : ""}`}>
            <p className="text-foreground-muted text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              This AICTE–ATAL sponsored Faculty Development Programme is designed to equip educators, researchers, and
              industry professionals with cutting-edge knowledge in Salesforce Integration with IoT and Fog Computing
              technologies.
            </p>
            <p className="text-foreground-muted text-lg leading-relaxed mb-6">
              The 6-day intensive programme will feature expert lectures, hands-on sessions, and real-world case studies
              covering edge-to-cloud innovations, sensor integration, and enterprise Salesforce platforms.
            </p>
            <p className="text-foreground-muted text-lg leading-relaxed">
              Participants will gain practical experience in deploying IoT solutions integrated with Salesforce CRM,
              understanding fog computing architectures, and implementing scalable enterprise solutions.
            </p>
          </div>

          {/* Right: Three Cards */}
          <div className="space-y-4">
            <div
              className={`p-6 bg-card border border-card-border rounded-lg shadow-[0_4px_20px_var(--card-shadow)] opacity-0 ${visible ? "animate-slide-up stagger-2" : ""}`}
            >
              <h3 className="text-xl font-bold text-foreground mb-2">Expert Faculty</h3>
              <p className="text-foreground-muted">
                Learn from eminent speakers and leading industry professionals with extensive
                experience in IoT and cloud technologies.
              </p>
            </div>

            <div
              className={`p-6 bg-card border border-card-border rounded-lg shadow-[0_4px_20px_var(--card-shadow)] opacity-0 ${visible ? "animate-slide-up stagger-3" : ""}`}
            >
              <h3 className="text-xl font-bold text-foreground mb-2">Hands-on Training</h3>
              <p className="text-foreground-muted">
                Practical sessions on Salesforce platform configuration, IoT device integration, and fog computing
                deployment strategies.
              </p>
            </div>

            <div
              className={`p-6 bg-card border border-card-border rounded-lg shadow-[0_4px_20px_var(--card-shadow)] opacity-0 ${visible ? "animate-slide-up stagger-4" : ""}`}
            >
              <h3 className="text-xl font-bold text-foreground mb-2">Certification</h3>
              <p className="text-foreground-muted">
                Receive AICTE–ATAL certification upon successful completion of the programme, recognized for career
                advancement and academic credits.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
