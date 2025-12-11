"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

const timelineItems = [
  { 
    title: "Day 1 (15th Dec)", 
    description: "Inauguration | Session 1: Salesforce Developer | Hands-on training / Labs",
    details: [
      { time: "9:30 AM", event: "Inauguration" },
      { time: "9:30 - 12:00", event: "Session 1: Salesforce Developer - Mr. ANKITSAHU/MAHAVAT | Salesforce-IoT Cloud" },
      { time: "12:00 - 1:00", event: "Article Discussion - Cloud Computing Model for IoT, Paradigm of Salesforce.com" },
      { time: "1:00 - 2:00", event: "Lunch" },
      { time: "2:00 - 4:30", event: "Session 2: Salesforce Developer - Mr. ANKITSAHU/MAHAVAT" },
      { time: "4:30 - 5:30", event: "Hands on training / Labs - Salesforce IoT Set-up environment using Raspberry Pi/Edge Devices" },
    ]
  },
  { 
    title: "Day 2 (16th Dec)", 
    description: "Session 3: Lead Technical Consultant | Session 4: Co-Founder - Conflicts | Hands-on training / Labs",
    details: [
      { time: "9:30 - 12:00", event: "Session 3: Lead Technical Consultant - Mr. AMITESHKHUVA" },
      { time: "12:00 - 1:00", event: "Article Discussion - Title of the Research Paper: Salesforce IoT Cloud Platform" },
      { time: "1:00 - 2:00", event: "Lunch" },
      { time: "2:00 - 4:30", event: "Session 4: Co-Founder - Conflicts - Mr. AMITESHKHUVA" },
      { time: "4:30 - 5:30", event: "Hands on training / Labs - Setting up Salesforce IoT Cloud & API integration with an IoT device" },
    ]
  },
  { 
    title: "Day 3 (17th Dec)", 
    description: "Session 5: Associate Professor | Session 6: Assistant Professor | Hands-on training / Labs",
    details: [
      { time: "9:30 - 12:00", event: "Session 5: Associate Professor - Dr.NIDHISHARMA | Distributed Systems, Cloud Computing" },
      { time: "12:00 - 1:00", event: "Article Discussion - Pre-Role of Salesforce Company framework" },
      { time: "1:00 - 2:00", event: "Lunch" },
      { time: "2:00 - 4:30", event: "Session 6: Assistant Professor - Dr.SAREESHPAWASKAR" },
      { time: "4:30 - 5:30", event: "Hands on training / Labs - Developing capacities into specific from Fog Point -> Salesforce IoT Cloud->Dashboard" },
    ]
  },
  { 
    title: "Day 4 (18th Dec)", 
    description: "Session 7: Associate Professor | Session 8: Real World Use Cases | Hands-on training / Labs",
    details: [
      { time: "9:30 - 12:00", event: "Session 7: Associate Professor - Dr.NINADMEHDHAL | Securing the Fog Computing" },
      { time: "12:00 - 1:00", event: "Article Discussion - Overview of Research Paper: Uplifting Integrity with AI Solutions" },
      { time: "1:00 - 2:00", event: "Lunch" },
      { time: "2:00 - 4:30", event: "Session 8: Real World Use Cases - Dr.NINADMEHDHAL" },
      { time: "4:30 - 5:30", event: "Hands on training / Labs - Implementing Alexa-live guidance analysis" },
    ]
  },
  { 
    title: "Day 5 (19th Dec)", 
    description: "Session 9: Software Developer | Hands-on training / Labs | Industrial Visit",
    details: [
      { time: "9:00 - 1:00", event: "Industrial Visit" },
      { time: "1:00 - 2:00", event: "Lunch" },
      { time: "2:00 - 4:30", event: "Session 9: Software Developer - Mrs.POOJASHIVATRE | Salesforce Sharp Solutions" },
      { time: "4:30 - 5:30", event: "Hands on training / Labs" },
    ]
  },
  { 
    title: "Day 6 (20th Dec)", 
    description: "Session 10: Assistant Professor | Article Summary | Valedictory Session",
    details: [
      { time: "9:30 - 12:00", event: "Session 10: Assistant Professor - Dr.MAHESHPAWASKAR | Salesforce, Node.js, IoT of Tailoring" },
      { time: "12:00 - 1:00", event: "Article Summary" },
      { time: "1:00 - 2:00", event: "Lunch" },
      { time: "2:00 - 4:00", event: "MCQ & Reflection Journal" },
      { time: "4:00 - 5:00", event: "Valedictory Session" },
    ]
  },
]

export default function Timeline() {
  const [visible, setVisible] = useState(false)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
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
      <div className="max-w-3xl mx-auto">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-bold text-foreground text-center mb-8 sm:mb-12 md:mb-16 opacity-0 ${visible ? "animate-fade-up" : ""}`}
        >
          Programme Timeline
        </h2>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-3 sm:left-4 md:left-1/2 top-0 bottom-0 w-px bg-divider md:transform md:-translate-x-1/2" />

          {timelineItems.map((item, index) => {
            const isExpanded = expandedIndex === index
            return (
              <div
                key={index}
                className={`relative flex items-start mb-8 last:mb-0 opacity-0 ${visible ? `animate-slide-up stagger-${index + 1}` : ""}`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-accent rounded-full transform -translate-x-1/2 mt-1.5" />

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-[50%]"}`}
                >
                  <div 
                    className={`p-5 bg-card border border-card-border rounded-lg cursor-pointer hover:border-accent transition-all duration-300 ${isExpanded ? 'border-accent' : ''}`}
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground mb-1">{item.title}</h3>
                        <p className="text-foreground-muted text-sm">{item.description}</p>
                      </div>
                      <ChevronDown 
                        className={`ml-3 w-5 h-5 text-accent transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </div>
                    
                    {/* Expanded Details */}
                    <div 
                      className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[1000px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="border-t border-card-border pt-4 space-y-3">
                        {item.details.map((detail, idx) => (
                          <div key={idx} className={`flex items-start gap-3 ${index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''}`}>
                            <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-1 rounded whitespace-nowrap">
                              {detail.time}
                            </span>
                            <p className="text-sm text-foreground-muted flex-1">
                              {detail.event}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
