"use client"

import { useEffect, useRef, useState } from "react"

const societies = [
  { name: "DHA Defence", city: "Lahore", image: "/Area-Guides/dha-defence-lahore.jpg" },
  { name: "Bahria Town", city: "Lahore", image: "/Area-Guides/bahria-town-lahore.jpg" },
  { name: "Park View City", city: "Islamabad", image: "/Area-Guides/park-view-city.jpg" },
  { name: "Bahria Orchard", city: "Lahore", image: "/Area-Guides/bahria-orchard.jpg" },
  { name: "Lake City", city: "Lahore", image: "/Area-Guides/lake-city-lahore.jpg" },
  { name: "Gulberg", city: "Lahore", image: "/Area-Guides/gulberg-lahore.jpg" },
  { name: "Askari 11", city: "Lahore", image: "/Area-Guides/askari-11.jpg" },
  { name: "Al Rehman Garden", city: "Lahore", image: "/Area-Guides/al-rehman-garden.jpg" },
]

export function SocietiesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    const autoScroll = setInterval(() => {
      if (!isPaused && container) {
        const maxScroll = container.scrollWidth - container.clientWidth
        const currentScroll = container.scrollLeft

        if (currentScroll >= maxScroll - 1) {
          container.scrollTo({ left: 0, behavior: "smooth" })
        } else {
          container.scrollBy({ left: 1, behavior: "auto" })
        }
      }
    }, 30)

    return () => clearInterval(autoScroll)
  }, [isPaused])

  return (
    <section className="py-12 bg-[#f5f3f0]">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Explore Societies in Pakistan</h2>

        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {societies.map((society, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[280px] bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <div className="relative h-[180px] overflow-hidden">
                <img
                  src={society.image || "/placeholder.svg"}
                  alt={society.name}
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-base mb-1 group-hover:text-primary transition-colors">
                  {society.name}
                </h3>
                <p className="text-sm text-gray-500">{society.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
