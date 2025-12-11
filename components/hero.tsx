"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-24 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        <source src="/hero-video.webm" type="video/webm" />
      </video>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-background/40 z-0" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Title */}
        <h1
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground leading-tight mb-4 sm:mb-6 opacity-0 ${visible ? "animate-fade-up" : ""}`}
        >
          AICTE–ATAL Sponsored 6-Day Faculty Development Programme (FDP)
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-accent mb-6 sm:mb-8 opacity-0 ${visible ? "animate-fade-up stagger-1" : ""}`}
        >
          Salesforce Integration with IoT & Fog Computing
        </p>

        {/* Details */}
        <p
          className={`text-base sm:text-lg md:text-xl text-foreground-muted mb-8 sm:mb-10 opacity-0 ${visible ? "animate-fade-up stagger-2" : ""}`}
        >
          15th – 20th December 2025 • 9:00 AM – 5:00 PM
          <br />
          APSIT, Thane (W)
        </p>

        {/* Badges */}
        <div className={`flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 opacity-0 ${visible ? "animate-fade-up stagger-3" : ""}`}>
          <span className="px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 bg-card border border-card-border rounded-md text-xs sm:text-sm font-medium text-foreground">
            OFFLINE MODE
          </span>
          <span className="px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 bg-card border border-card-border rounded-md text-xs sm:text-sm font-medium text-foreground">
            Free – Sponsored by AICTE–ATAL
          </span>
          <span className="px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 bg-card border border-card-border rounded-md text-xs sm:text-sm font-medium text-foreground">
            Emerging Technologies – Fog Computing
          </span>
        </div>
      </div>
    </section>
  )
}
