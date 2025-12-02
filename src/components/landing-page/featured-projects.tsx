"use client"

import { useState } from "react"
import { ArrowRight, Building2, Home, ChevronLeft } from 'lucide-react'
// import Image from "next/image"
// import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    id: 1,
    name: "Urban Arx, Lahore",
    location: "Lahore, CBD Punjab (PCBDDA)",
    price: "PKR 2.85 Crore to 32.1 Crore",
    image: "/283715528-400x300.jpeg",
    types: ["Flats", "Penthouse", "Offices", "Commercial"],
    area: "225 sqft to 4376 sqft",
    isHot: true
  },
  {
    id: 2,
    name: "Urban Jade, Lahore",
    location: "Lahore, Main Canal Bank Road",
    price: "PKR 1.57 Crore to 12.85 Crore",
    image: "/255023430-400x300.jpeg",
    types: ["Flats", "Penthouse", "Shops"],
    area: "411 sqft to 3434 sqft",
    isHot: true
  },
  {
    id: 3,
    name: "Urban Vault, Lahore",
    location: "Lahore, NSIT City",
    price: "PKR 2.3 Crore to 68.5 Crore",
    image: "/276489404-400x300.jpeg",
    types: ["Shops", "Commercial", "Offices", "Buildings", "Flats"],
    area: "459 sqft to 15394 sqft",
    isHot: true
  },
  {
    id: 4,
    name: "Urban Heights, Islamabad",
    location: "Islamabad, Blue Area",
    price: "PKR 3.5 Crore to 45.2 Crore",
    image: "/279679251-400x300.jpeg",
    types: ["Offices", "Luxury Apartments"],
    area: "500 sqft to 5000 sqft",
    isHot: true
  },
  {
    id: 5,
    name: "Urban Mall, Karachi",
    location: "Karachi, Clifton",
    price: "PKR 1.2 Crore to 15.5 Crore",
    image: "/284663758-400x300.jpeg",
    types: ["Shops", "Food Court"],
    area: "150 sqft to 1200 sqft",
    isHot: false
  },
  {
    id: 6,
    name: "Urban Villas, Rawalpindi",
    location: "Rawalpindi, Bahria Town",
    price: "PKR 5.5 Crore to 12.5 Crore",
    image: "288652337-400x300.jpeg",
    types: ["Villas", "Houses"],
    area: "5 Marla to 1 Kanal",
    isHot: true
  }
]

export function FeaturedProjects() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + 1 >= projects.length - itemsPerPage + 1 ? 0 : prev + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? projects.length - itemsPerPage : prev - 1
    )
  }

  return (
    <section className="py-8 bg-[#fcfaf8]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-blue-50 rounded-lg p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-800">UrbanEstateHub Projects</h2>
              <Badge className="bg-red-500 hover:bg-red-600 text-white border-none rounded-full px-3 font-normal">
                <span className="mr-1">📈</span> Trending
              </Badge>
            </div>

          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out gap-4"
                style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
              >
                {projects.map((project) => (
                  <div 
                    key={project.id} 
                    className="min-w-[calc(33.333%-11px)] bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                  >
                    <div className="relative h-48 w-full">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.name}
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {project.isHot && (
                        <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                          HOT
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-bold text-gray-800 mb-1">{project.price}</div>
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{project.name}</h3>
                      <div className="text-xs text-gray-500 mb-3">{project.location}</div>
                      
                      <div className="flex items-start gap-2 mb-2">
                        <Home className="h-3.5 w-3.5 text-gray-400 mt-0.5 shrink-0" />
                        <span className="text-xs text-gray-600 line-clamp-1">{project.types.join(", ")}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Building2 className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                        <span className="text-xs text-gray-600">{project.area}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <button 
              onClick={prevSlide}
              className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg border border-gray-100 hover:bg-gray-50 z-10 hidden md:block disabled:opacity-50"
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg border border-gray-100 hover:bg-gray-50 z-10 hidden md:block"
            >
              <ArrowRight className="h-5 w-5 text-green-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
