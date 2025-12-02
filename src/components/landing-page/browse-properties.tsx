"use client"

import { useState } from "react"
import { Home, Warehouse, Map } from 'lucide-react'

import { cn } from "@/lib/utils"

type TabType = "popular" | "type" | "area"

const homesData = {
  popular: [
    { label: "5 Marla", sub: "Houses" },
    { label: "10 Marla", sub: "Houses" },
    { label: "3 Marla", sub: "Houses" },
    { label: "Under 15000", sub: "Homes" },
    { label: "Furnished", sub: "Houses" },
    { label: "Furnished", sub: "Rooms" },
  ],
  type: [
    { label: "Houses", sub: "" },
    { label: "Flats", sub: "" },
    { label: "Upper Portion", sub: "" },
    { label: "Lower Portion", sub: "" },
    { label: "Farmhouse", sub: "" },
    { label: "Penthouse", sub: "" },
  ],
  area: [
    { label: "5 Marla", sub: "Houses" },
    { label: "3 Marla", sub: "Houses" },
    { label: "7 Marla", sub: "Houses" },
    { label: "8 Marla", sub: "Houses" },
    { label: "10 Marla", sub: "Houses" },
    { label: "1 Kanal", sub: "Houses" },
  ],
}

const plotsData = {
  popular: [
    { label: "5 Marla", sub: "Plots" },
    { label: "10 Marla", sub: "Plots" },
    { label: "1 Kanal", sub: "Plots" },
    { label: "Residential", sub: "Plots" },
    { label: "Commercial", sub: "Plots" },
    { label: "Files", sub: "Plots" },
  ],
  type: [
    { label: "Residential Plot", sub: "" },
    { label: "Commercial Plot", sub: "" },
    { label: "Plot File", sub: "" },
    { label: "Plot Form", sub: "" },
    { label: "Agricultural", sub: "" },
    { label: "Industrial", sub: "" },
  ],
  area: [
    { label: "5 Marla", sub: "Plots" },
    { label: "10 Marla", sub: "Plots" },
    { label: "1 Kanal", sub: "Plots" },
    { label: "2 Kanal", sub: "Plots" },
    { label: "5 Kanal", sub: "Plots" },
    { label: "10 Kanal", sub: "Plots" },
  ],
}

const commercialData = {
  popular: [
    { label: "Furnished", sub: "Offices" },
    { label: "New", sub: "Shops" },
    { label: "Small", sub: "Shops" },
    { label: "Running", sub: "Shops" },
    { label: "Commercial...", sub: "Others" },
    { label: "Small", sub: "Offices" },
  ],
  type: [
    { label: "Office", sub: "" },
    { label: "Shop", sub: "" },
    { label: "Building", sub: "" },
    { label: "Warehouse", sub: "" },
    { label: "Factory", sub: "" },
    { label: "Others", sub: "" },
  ],
  area: [
    { label: "Less than 100 sq..", sub: "Commercial" },
    { label: "100-200 sq ft", sub: "Commercial" },
    { label: "200-300 sq ft", sub: "Commercial" },
    { label: "300-400 sq ft", sub: "Commercial" },
    { label: "More than 500 s...", sub: "Commercial" },
  ],
}

export function BrowseProperties() {
  const [homesTab, setHomesTab] = useState<TabType>("popular")
  const [plotsTab, setPlotsTab] = useState<TabType>("popular")
  const [commercialTab, setCommercialTab] = useState<TabType>("popular")

  return (
    <section className="py-12 bg-[#fcfaf8]">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Browse Properties</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* Homes Card */}
          <PropertyCard 
            title="Homes" 
            icon={<Home className="w-8 h-8 text-green-600 fill-green-100" />} 
            activeTab={homesTab}
            onTabChange={setHomesTab}
            data={homesData[homesTab]}
            colorClass="text-primary"
            bgClass="bg-primary"
          />

          {/* Plots Card */}
          <PropertyCard 
            title="Plots" 
            icon={<Map className="w-8 h-8 text-primary fill-orange-100" />}
            activeTab={plotsTab}
            onTabChange={setPlotsTab}
            data={plotsData[plotsTab]}
            colorClass="text-primary"
            bgClass="bg-primary"
          />

          {/* Commercial Card */}
          <PropertyCard 
            title="Commercial" 
            icon={<Warehouse className="w-8 h-8 text-primary fill-blue-100" />}
            activeTab={commercialTab}
            onTabChange={setCommercialTab}
            data={commercialData[commercialTab]}
            colorClass="text-primary"
            bgClass="bg-primary"
          />
        </div>
      </div>
    </section>
  )
}

function PropertyCard({ 
  title, 
  icon, 
  activeTab, 
  onTabChange, 
  data,
  colorClass,
  bgClass
}: { 
  title: string
  icon: React.ReactNode
  activeTab: TabType
  onTabChange: (t: TabType) => void
  data: { label: string, sub: string }[]
  colorClass: string
  bgClass: string
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden relative hover:-translate-y-1 transition-transform duration-300 ">
      <div className="p-6 pb-6">
        <div className="flex items-center gap-3 mb-6">
          <div className={cn("p-2 rounded-full bg-opacity-10", bgClass.replace('bg-', 'bg-opacity-10 bg-'))}>
            {/* We clone the icon to pass the color class if needed, or just rely on the wrapper */}
            <div className={colorClass}>{icon}</div>
          </div>
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-gray-100 mb-6">
          {["popular", "type", "area"].map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab as TabType)}
              className={cn(
                "pb-3 text-sm font-medium capitalize transition-colors relative",
                activeTab === tab ? cn("text-gray-800 font-bold", colorClass) : "text-gray-400 hover:text-gray-600"
              )}
            >
              {tab === "area" ? "Area Size" : tab}
              {activeTab === tab && (
                <span className={cn("absolute bottom-0 left-0 w-full h-0.5", bgClass)} />
              )}
            </button>
          ))}
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-3 gap-3">
          {data.map((item, i) => (
            <div 
              key={i} 
              className="flex flex-col items-center justify-center py-4 px-2 border border-gray-100 rounded hover:shadow-md transition-all duration-300 cursor-pointer h-[80px] text-center hover:-translate-y-0.5"
            >
              <span className="text-xs font-bold text-gray-800 line-clamp-1">{item.label}</span>
              {item.sub && <span className="text-[10px] text-gray-500 mt-0.5">{item.sub}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
