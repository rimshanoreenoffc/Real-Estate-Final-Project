"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const citiesData = {
  Lahore: [
    { name: "DHA Defence", link: "#" },
    { name: "Marina Sports City", link: "#" },
    { name: "Park View City", link: "#" },
    { name: "Lahore Smart City", link: "#" },
  ],
  Karachi: [
    { name: "Gadap Town", link: "#" },
    { name: "DHA Defence", link: "#" },
    { name: "Federal B Area", link: "#" },
    { name: "Clifton", link: "#" },
  ],
  Islamabad: [
    { name: "DHA Defence", link: "#" },
    { name: "Bahria Town", link: "#" },
    { name: "Park View City", link: "#" },
    { name: "MIVIDA", link: "#" },
  ],
  Rawalpindi: [
    { name: "Capital Smart City", link: "#" },
    { name: "Taj Residencia", link: "#" },
    { name: "Bahria Town Rawalpindi", link: "#" },
    { name: "Avenue 2 Housing Scheme", link: "#" },
  ],
  Faisalabad: [
    { name: "Muslim Town", link: "#" },
    { name: "Citi Housing", link: "#" },
    { name: "Eden Valley", link: "#" },
  ],
  Peshawar: [
    { name: "Nova City", link: "#" },
    { name: "New Peshawar Valley", link: "#" },
    { name: "DHA Defence", link: "#" },
  ],
}

const usefulLinks = [
  { name: "Lahore Smart City", link: "#" },
  { name: "Park View City Lahore", link: "#" },
  { name: "Park View City Islamabad", link: "#" },
  { name: "Al-Noor Orchard", link: "#" },
  { name: "DHA Valley", link: "#" },
  { name: "LDA City Lahore", link: "#" },
  { name: "Lake City Lahore", link: "#" },
  { name: "Gulberg Greens", link: "#" },
]

export function MostViewedSocieties() {
  const [activeCity, setActiveCity] = useState<keyof typeof citiesData>("Lahore")

  return (
    <section className="py-12 bg-white border-t">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Most Viewed Societies</h2>

        {/* City Tabs */}
        <div className="flex gap-8 border-b mb-8">
          {(Object.keys(citiesData) as Array<keyof typeof citiesData>).map((city) => (
            <button
              key={city}
              onClick={() => setActiveCity(city)}
              className={cn(
                "pb-3 text-sm font-medium transition-colors relative",
                activeCity === city ? "text-primary font-bold" : "text-gray-600 hover:text-gray-800",
              )}
            >
              {city}
              {activeCity === city && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />}
            </button>
          ))}
        </div>

        {/* City Content */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-700">Most viewed societies in {activeCity}</h3>
            <a href="#" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
              View {activeCity} Area Guide <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {citiesData[activeCity].map((society, index) => (
              <a
                key={index}
                href={society.link}
                className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors group"
              >
                <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                <span className="text-sm">{society.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-medium text-gray-700 mb-6">Useful Links</h3>
          <div className="grid grid-cols-3 gap-6">
            {usefulLinks.map((link, index) => (
              <a
                key={index}
                href={link.link}
                className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors group"
              >
                <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                <span className="text-sm">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
