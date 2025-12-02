"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const cities = [
  "Dinga",
  "Winder",
  "Mehrabpur",
  "Lahore",
  "Islamabad",
  "Karachi",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Gujranwala",
]

const societies = [
  "Al Rehman Garden Phase 2",
  "Sui Gas Society Phase 2 - Block C",
  "DHA Phase 8 - Block Q",
  "DHA Phase 4 - Block JJ",
  "Lake City Meadows Phase 1 - Block B",
  "Wapda Town Phase 2 - Block P1",
  "Bahria Town",
  "DHA Defence",
  "Park View City",
  "Bahria Orchard",
  "Gulberg",
  "Model Town",
]

export function AreaGuidesDropdown() {
  const [selectedCity, setSelectedCity] = useState("Lahore")

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="hover:text-gray-200 uppercase tracking-wide flex items-center gap-1">
          Area Guides
          <ChevronDown className="h-3 w-3" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[600px] p-0" align="start" sideOffset={5}>
        <div className="p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* City Column */}
            <div>
              <label className="text-xs font-bold text-gray-500 mb-2 block uppercase">City</label>
              <div className="border rounded h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                {cities.map((city) => (
                  <div
                    key={city}
                    className={`px-4 py-2 cursor-pointer text-sm ${
                      selectedCity === city ? "bg-primary text-white" : "hover:bg-gray-100 text-gray-700"
                    }`}
                    onClick={() => setSelectedCity(city)}
                  >
                    {city}
                  </div>
                ))}
              </div>
            </div>

            {/* Society Column */}
            <div>
              <label className="text-xs font-bold text-gray-500 mb-2 block uppercase">Society</label>
              <div className="border rounded h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase sticky top-0 bg-white border-b">
                  Popular Societies
                </div>
                {societies.map((society) => (
                  <div
                    key={society}
                    className="px-4 py-2 cursor-pointer text-sm hover:bg-gray-100 text-gray-700 flex items-center gap-2"
                  >
                    <span className="text-gray-400">📍</span>
                    {society}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
