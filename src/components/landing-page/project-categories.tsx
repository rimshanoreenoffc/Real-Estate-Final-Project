"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight, Building2, Home, Store, Building, Warehouse, Tractor, Trees } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  { icon: Building2, name: "Flats", count: "485 Projects", color: "bg-red-50 text-red-500" },
  { icon: Trees, name: "Plots", count: "422 Projects", color: "bg-blue-50 text-blue-500" },
  { icon: Store, name: "Shops", count: "323 Projects", color: "bg-blue-50 text-blue-400" },
  { icon: Home, name: "Houses", count: "163 Projects", color: "bg-green-50 text-green-500" },
  { icon: Building, name: "Commercial Plots", count: "147 Projects", color: "bg-purple-50 text-purple-500" },
  { icon: Building2, name: "Offices", count: "104 Projects", color: "bg-teal-50 text-teal-500" },
  { icon: Building, name: "Penthouse", count: "34 Projects", color: "bg-cyan-50 text-cyan-500" },
  { icon: Home, name: "Farm Houses", count: "19 Projects", color: "bg-indigo-50 text-indigo-500" },
  { icon: Building2, name: "Buildings", count: "10 Projects", color: "bg-emerald-50 text-emerald-500" },
  { icon: Warehouse, name: "Warehouses", count: "2 Projects", color: "bg-orange-50 text-orange-500" },
  { icon: Tractor, name: "Agricultural Land", count: "1 Projects", color: "bg-lime-50 text-lime-500" },
]

export function ProjectCategories() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Browse Projects by Category</h2>

      <div className="relative group">
        <Button
          variant="outline"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 h-10 w-10 rounded-full bg-white shadow-md border-gray-200 hover:bg-gray-50 hover:text-[#5D4037]"
          onClick={() => scroll("left")}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>

        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 snap-x"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((category, index) => (
            <div
              key={index}
              className="min-w-[220px] bg-white border border-gray-100 rounded-lg p-4 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer snap-start"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${category.color}`}>
                <category.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm">{category.name}</h3>
                <p className="text-xs text-gray-500">{category.count}</p>
              </div>
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 h-10 w-10 rounded-full bg-white shadow-md border-gray-200 hover:bg-gray-50 hover:text-[#5D4037]"
          onClick={() => scroll("right")}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>
    </div>
  )
}
