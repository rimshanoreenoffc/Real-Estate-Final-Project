"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface HeroSearchProps {
  activeTab: string
  selectedCity: string
  setSelectedCity: (city: string) => void
  onOpenAreaModal: () => void
  onOpenCurrencyModal: () => void
}

export function HeroSearch({
  selectedCity,
  setSelectedCity,
  onOpenAreaModal,
  onOpenCurrencyModal,
}: HeroSearchProps) {
  const [showMoreOptions, setShowMoreOptions] = useState(false)
  const [propertyType, setPropertyType] = useState("Homes")
  const [activePropertyTab, setActivePropertyTab] = useState("HOMES")

  // Reset all search fields
  const handleReset = () => {
    setSelectedCity("Islamabad")
    setPropertyType("Homes")
    setActivePropertyTab("HOMES")
    // Add logic to reset inputs/selects if they were controlled
  }

  return (
    <div className="bg-black/60 p-4 rounded-sm w-full backdrop-blur-sm">
      <div className="flex gap-2 mb-3">
        {/* City Dropdown */}
        <div className="w-[180px] bg-white rounded-sm">
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="h-12 border-none focus:ring-0 text-gray-700 font-normal rounded-sm">
              <div className="flex flex-col items-start text-left w-full overflow-hidden">
                <span className="text-[10px] text-gray-400 uppercase font-bold">City</span>
                <span className="text-sm font-medium truncate w-full">{selectedCity}</span>
              </div>
            </SelectTrigger>
            <SelectContent>
              {[
                "Islamabad",
                "Lahore",
                "Karachi",
                "Rawalpindi",
                "Faisalabad",
                "Peshawar",
                "Multan",
                "Gujranwala",
                "Quetta",
                "Hyderabad",
              ].map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Location Input */}
        <div className="flex-1 bg-white rounded-sm relative">
          <div className="absolute top-2 left-3 text-[10px] text-gray-400 uppercase font-bold z-10">Location</div>
          <Input
            className="h-12 pt-5 border-none focus-visible:ring-0 rounded-sm text-sm placeholder:text-gray-300"
            placeholder="Enter location"
          />
        </div>

        {/* Find Button */}
        <Button className="h-12 px-10 bg-primary hover:bg-primary/90 text-white font-bold uppercase text-sm rounded-sm">
          Find
        </Button>
      </div>

      {/* More Options Expandable Area */}
      {showMoreOptions && (
        <div className="grid grid-cols-4 gap-2 mb-3 animate-in fade-in slide-in-from-top-2">
          {/* Property Type Dropdown */}
          <Popover>
            <PopoverTrigger asChild>
              <div className="bg-white rounded-sm h-12 px-3 flex items-center justify-between cursor-pointer group">
                <div className="flex flex-col items-start text-left">
                  <span className="text-[10px] text-gray-400 uppercase font-bold group-hover:text-primary">
                    Property Type
                  </span>
                  <span className="text-sm font-medium text-gray-700 truncate">{propertyType}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-[600px] p-0" align="start">
              <div className="flex border-b">
                {["HOMES", "PLOTS", "COMMERCIAL"].map((tab) => (
                  <button
                    key={tab}
                    className={cn(
                      "flex-1 py-3 text-sm font-bold uppercase transition-colors",
                      activePropertyTab === tab
                        ? "text-primary border-b-2 border-primary"
                        : "text-gray-500 hover:text-gray-700",
                    )}
                    onClick={() => setActivePropertyTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="p-4">
                <div className="grid grid-cols-4 gap-3">
                  {activePropertyTab === "HOMES" && (
                    <>
                      {["House", "Flat", "Upper Portion", "Lower Portion", "Farm House", "Room", "Penthouse"].map(
                        (item) => (
                          <div
                            key={item}
                            className="text-sm text-gray-600 hover:text-primary cursor-pointer py-1 px-2 hover:bg-gray-50 rounded"
                            onClick={() => setPropertyType(item)}
                          >
                            {item}
                          </div>
                        ),
                      )}
                    </>
                  )}
                  {activePropertyTab === "PLOTS" && (
                    <>
                      {[
                        "Residential Plot",
                        "Commercial Plot",
                        "Agricultural Land",
                        "Industrial Land",
                        "Plot File",
                        "Plot Form",
                      ].map((item) => (
                        <div
                          key={item}
                          className="text-sm text-gray-600 hover:text-primary cursor-pointer py-1 px-2 hover:bg-gray-50 rounded"
                          onClick={() => setPropertyType(item)}
                        >
                          {item}
                        </div>
                      ))}
                    </>
                  )}
                  {activePropertyTab === "COMMERCIAL" && (
                    <>
                      {["Office", "Shop", "Warehouse", "Factory", "Building", "Other"].map((item) => (
                        <div
                          key={item}
                          className="text-sm text-gray-600 hover:text-primary cursor-pointer py-1 px-2 hover:bg-gray-50 rounded"
                          onClick={() => setPropertyType(item)}
                        >
                          {item}
                        </div>
                      ))}
                    </>
                  )}
                </div>
                <div className="flex justify-between items-center mt-6 pt-3 border-t">
                  <button
                    className="text-gray-400 hover:text-gray-600 text-xs font-bold uppercase"
                    onClick={() => setPropertyType("Homes")}
                  >
                    Reset
                  </button>
                  <button className="text-white bg-gray-800 hover:bg-gray-700 px-4 py-1 rounded text-xs font-bold uppercase">
                    Close
                  </button>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Price Range */}
          <Popover>
            <PopoverTrigger asChild>
              <div className="bg-white rounded-sm h-12 px-3 flex items-center justify-between cursor-pointer group">
                <div className="flex flex-col items-start text-left">
                  <span className="text-[10px] text-gray-400 uppercase font-bold group-hover:text-primary">
                    Price (PKR)
                  </span>
                  <span className="text-sm font-medium text-gray-700 truncate">0 to Any</span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] p-4" align="start">
              <div className="flex gap-2 items-center mb-2">
                <div className="flex-1">
                  <span className="text-xs text-gray-500 font-bold mb-1 block">MIN:</span>
                  <div className="border rounded p-1 text-center bg-gray-50 font-medium text-sm">0</div>
                </div>
                <span className="text-gray-400 mt-5">to</span>
                <div className="flex-1">
                  <span className="text-xs text-gray-500 font-bold mb-1 block">MAX:</span>
                  <div className="border rounded p-1 text-center bg-gray-50 font-medium text-sm">Any</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 h-48 overflow-y-auto custom-scrollbar">
                <div className="flex flex-col gap-1">
                  <button className="bg-primary text-white text-sm py-1 rounded">0</button>
                  {["5 Lac", "10 Lac", "20 Lac", "50 Lac", "1 Crore", "2 Crore", "5 Crore", "10 Crore"].map((p) => (
                    <button key={`min-${p}`} className="text-sm text-gray-600 hover:bg-gray-100 py-1 rounded">
                      {p}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-1">
                  <button className="bg-primary text-white text-sm py-1 rounded">Any</button>
                  {["5 Lac", "10 Lac", "20 Lac", "50 Lac", "1 Crore", "2 Crore", "5 Crore", "10 Crore"].map((p) => (
                    <button key={`max-${p}`} className="text-sm text-gray-600 hover:bg-gray-100 py-1 rounded">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Area Range */}
          <Popover>
            <PopoverTrigger asChild>
              <div className="bg-white rounded-sm h-12 px-3 flex items-center justify-between cursor-pointer group">
                <div className="flex flex-col items-start text-left">
                  <span className="text-[10px] text-gray-400 uppercase font-bold group-hover:text-primary">
                    Area (Marla)
                  </span>
                  <span className="text-sm font-medium text-gray-700 truncate">0 to Any</span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] p-4" align="start">
              <div className="flex justify-between items-center mb-2">
                <span
                  className="text-primary text-xs font-bold cursor-pointer hover:underline"
                  onClick={onOpenAreaModal}
                >
                  Change area unit (Marla)
                </span>
              </div>
              <div className="flex gap-2 items-center mb-2">
                <div className="flex-1">
                  <span className="text-xs text-gray-500 font-bold mb-1 block">MIN:</span>
                  <div className="border rounded p-1 text-center bg-gray-50 font-medium text-sm">0</div>
                </div>
                <span className="text-gray-400 mt-5">to</span>
                <div className="flex-1">
                  <span className="text-xs text-gray-500 font-bold mb-1 block">MAX:</span>
                  <div className="border rounded p-1 text-center bg-gray-50 font-medium text-sm">Any</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 h-48 overflow-y-auto custom-scrollbar">
                <div className="flex flex-col gap-1">
                  <button className="bg-primary text-white text-sm py-1 rounded">0</button>
                  {[1, 2, 3, 5, 8, 10, 20, 50, 100].map((a) => (
                    <button key={`min-area-${a}`} className="text-sm text-gray-600 hover:bg-gray-100 py-1 rounded">
                      {a}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-1">
                  <button className="bg-primary text-white text-sm py-1 rounded">Any</button>
                  {[1, 2, 3, 5, 8, 10, 20, 50, 100].map((a) => (
                    <button key={`max-area-${a}`} className="text-sm text-gray-600 hover:bg-gray-100 py-1 rounded">
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Beds Dropdown */}
          <Popover>
            <PopoverTrigger asChild>
              <div className="bg-white rounded-sm h-12 px-3 flex items-center justify-between cursor-pointer group">
                <div className="flex flex-col items-start text-left">
                  <span className="text-[10px] text-gray-400 uppercase font-bold group-hover:text-primary">Beds</span>
                  <span className="text-sm font-medium text-gray-700 truncate">All</span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-[100px] p-1" align="start">
              <div className="flex flex-col">
                <button className="bg-primary text-white text-sm py-1.5 px-3 rounded-sm text-left">All</button>
                <button className="text-sm text-gray-700 hover:bg-gray-100 py-1.5 px-3 rounded-sm text-left">
                  Studio
                </button>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    className="text-sm text-gray-700 hover:bg-gray-100 py-1.5 px-3 rounded-sm text-left"
                  >
                    {num}
                  </button>
                ))}
                <button className="text-sm text-gray-700 hover:bg-gray-100 py-1.5 px-3 rounded-sm text-left">
                  10+
                </button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      )}

      {/* Bottom Links */}
      <div className="flex items-center gap-4 text-white text-xs">
        <button
          className="flex items-center hover:underline font-bold"
          onClick={() => setShowMoreOptions(!showMoreOptions)}
        >
          {showMoreOptions ? (
            <>
              <ChevronUp className="h-4 w-4 mr-1" /> Less Options
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4 mr-1" /> More Options
            </>
          )}
        </button>

        {/* Only show these when options expanded in the image provided, 
            but standard behavior usually keeps them or moves them. 
            User image 1 shows them visible when expanded. 
        */}
        <div className="h-3 w-px bg-white/30"></div>
        <button className="hover:underline text-blue-300" onClick={onOpenCurrencyModal}>
          Change Currency
        </button>
        <div className="h-3 w-px bg-white/30"></div>
        <button className="hover:underline text-blue-300" onClick={onOpenAreaModal}>
          Change Area Unit
        </button>
        <div className="h-3 w-px bg-white/30"></div>
        <button className="hover:underline text-gray-300" onClick={handleReset}>
          Reset Search
        </button>
      </div>
    </div>
  )
}
