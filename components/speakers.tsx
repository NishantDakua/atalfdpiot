"use client"

import { useRef, useEffect, useState } from "react"
import ChromaGrid, { type ChromaItem } from "./ChromaGrid"

export default function Speakers() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const speakers: ChromaItem[] = [
    {
      image: "/speakers/Dr.Mahesh Pawaskar.jpeg",
      title: "Dr. Mahesh Pawaskar",
      subtitle: "Expert Speaker",
      borderColor: "#3B82F6",
      gradient: "linear-gradient(145deg, #3B82F6, #000)",
    },
    {
      image: "/speakers/Dr.Nidhi Sharma.jpeg",
      title: "Dr. Nidhi Sharma",
      subtitle: "Expert Speaker",
      borderColor: "#10B981",
      gradient: "linear-gradient(180deg, #10B981, #000)",
    },
    {
      image: "/speakers/Dr.Ninad Mehendale.jpeg",
      title: "Dr. Ninad Mehendale",
      subtitle: "Expert Speaker",
      borderColor: "#F59E0B",
      gradient: "linear-gradient(165deg, #F59E0B, #000)",
    },
    {
      image: "/speakers/Mr.Amith Mohan.jpeg",
      title: "Mr. Amith Mohan",
      subtitle: "Expert Speaker",
      borderColor: "#EF4444",
      gradient: "linear-gradient(195deg, #EF4444, #000)",
    },
    {
      image: "/speakers/Mr.Ankush Gaikwad.jpeg",
      title: "Mr. Ankush Gaikwad",
      subtitle: "Expert Speaker",
      borderColor: "#8B5CF6",
      gradient: "linear-gradient(225deg, #8B5CF6, #000)",
    },
    {
      image: "/speakers/Pooja Mhatre.jpg",
      title: "Pooja Mhatre",
      subtitle: "Expert Speaker",
      borderColor: "#06B6D4",
      gradient: "linear-gradient(135deg, #06B6D4, #000)",
    },
  ]

  return (
    <section
      ref={ref}
      id="speakers"
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 relative"
    >
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-8 sm:mb-12 md:mb-16 opacity-0 ${visible ? "animate-fade-up" : ""}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            Our Expert Speakers
          </h2>
          <p className="text-base sm:text-lg text-foreground-muted max-w-2xl mx-auto px-4">
            Learn from industry leaders and experts in Salesforce, IoT, and Fog Computing
          </p>
        </div>

        <div style={{ minHeight: '600px', position: 'relative' }} className="sm:min-h-[700px] md:min-h-[900px]">
          <ChromaGrid 
            items={speakers}
            radius={300}
            damping={0.45}
            fadeOut={0.6}
            ease="power3.out"
          />
        </div>
      </div>
    </section>
  )
}
