"use client"

import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TitaniumAgencies } from "@/components/landing-page/titanium-agencies"
import { FeaturedAgencies } from "@/components/landing-page/featured-agencies"
import { Footer } from "@/components/landing-page/footer"

export function AgentsView() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#fcfaf8]">

      {/* Hero Section */}
      <section className="relative h-[420px] w-full flex flex-col items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/luxury-modern-house-exterior-dusk (1).jpg"
            alt="Real Estate Background"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 w-full max-w-[900px] px-4 flex flex-col items-center">
          <h1 className="text-white text-2xl md:text-3xl font-normal text-center mb-4 drop-shadow-md">
            Find Top Real Estate Agents in Pakistan
          </h1>

          <p className="text-white text-xs md:text-sm text-center mb-6 drop-shadow-md">
            Search the real estate agents in Pakistan dealing in properties for sale and rent.
          </p>

          {/* Search Bar */}
          <div className="bg-black/60 p-4 rounded-md w-full backdrop-blur-sm shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">

              {/* Property Type */}
<div className="space-y-1">
  <label className="text-[9px] font-bold text-gray-300 uppercase">Property Type</label>

  <Popover>
    <PopoverTrigger className="w-full h-10 bg-white rounded-sm text-sm font-medium text-[#8B4513] border-none px-3 flex items-center justify-between">
      All
    </PopoverTrigger>

    <PopoverContent
  side="bottom"
  sideOffset={4}
  align="start"
  avoidCollisions={false}
  className="w-[420px] p-0 shadow-xl rounded-md"
>


      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center justify-between">
        <span className="text-sm text-gray-500 font-semibold">Property Type</span>
        <span className="text-xs text-green-600 font-medium cursor-pointer hover:underline">
          View All →
        </span>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="homes" className="w-full">
        <TabsList className="grid grid-cols-3 w-full bg-transparent border-b rounded-none px-4">
          <TabsTrigger value="homes" className="text-xs font-semibold">Homes</TabsTrigger>
          <TabsTrigger value="plots" className="text-xs font-semibold">Plots</TabsTrigger>
          <TabsTrigger value="commercial" className="text-xs font-semibold">Commercial</TabsTrigger>
        </TabsList>

        {/* --------------------- HOMES --------------------- */}
        <TabsContent value="homes">
          <div className="grid grid-cols-2 gap-y-4 gap-x-2 px-6 py-4">

            {[
              { icon: "🏠", label: "Houses" },
              { icon: "🏢", label: "Flat" },
              { icon: "⬆️", label: "Upper Portion" },
              { icon: "⬇️", label: "Lower Portion" },
              { icon: "🌳", label: "Farm House" },
              { icon: "🚪", label: "Room" },
              { icon: "🏙️", label: "Penthouse" },
            ].map((item, i) => (
              <button
                key={i}
                className="flex items-center space-x-3 text-sm text-gray-700 hover:text-green-700"
              >
                <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-lg">
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </button>
            ))}

          </div>
        </TabsContent>

        {/* --------------------- PLOTS --------------------- */}
        <TabsContent value="plots">
          <div className="grid grid-cols-2 gap-y-4 gap-x-2 px-6 py-4">

            {[
              { icon: "📐", label: "Residential Plot" },
              { icon: "🏭", label: "Commercial Plot" },
              { icon: "🌾", label: "Agricultural Land" },
              { icon: "⚙️", label: "Industrial Land" },
              { icon: "📄", label: "Plot File" },
              { icon: "🧾", label: "Plot Form" },
            ].map((item, i) => (
              <button
                key={i}
                className="flex items-center space-x-3 text-sm text-gray-700 hover:text-green-700"
              >
                <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-lg">
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </button>
            ))}

          </div>
        </TabsContent>

        {/* --------------------- COMMERCIAL --------------------- */}
        <TabsContent value="commercial">
          <div className="grid grid-cols-2 gap-y-4 gap-x-2 px-6 py-4">

            {[
              { icon: "🏢", label: "Office" },
              { icon: "🛒", label: "Shop" },
              { icon: "📦", label: "Warehouse" },
              { icon: "🏭", label: "Factory" },
              { icon: "🏬", label: "Building" },
              { icon: "📌", label: "Other" },
            ].map((item, i) => (
              <button
                key={i}
                className="flex items-center space-x-3 text-sm text-gray-700 hover:text-green-700"
              >
                <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-lg">
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </button>
            ))}

          </div>
        </TabsContent>

      </Tabs>
    </PopoverContent>
  </Popover>
</div>


              {/* ====================== CITY ====================== */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-300 uppercase">City</label>
                <Select defaultValue="lahore">
                  <SelectTrigger className="w-full h-10 border-none rounded-sm text-sm font-medium text-[#8B4513] bg-white">
                    <SelectValue placeholder="Lahore" />
                  </SelectTrigger>
                  <SelectContent className="max-h-40 overflow-y-auto">
                    {[
                      "Lahore", "Islamabad", "Karachi", "Rawalpindi", "Multan",
                      "Faisalabad", "Peshawar", "Quetta", "Sialkot", "Bahawalpur"
                    ].map(city => (
                      <SelectItem key={city} value={city.toLowerCase()}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* ====================== LOCATIONS ====================== */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-300 uppercase">Locations</label>
                <Select>
                  <SelectTrigger className="w-full h-10 border-none rounded-sm text-sm font-normal text-gray-500 bg-white">
                    <SelectValue placeholder="Select Location" />
                  </SelectTrigger>
                  <SelectContent className="max-h-40 overflow-y-auto">
                    {[
                      "DHA", "Bahria Town", "Gulberg", "Johar Town", "Model Town",
                      "Cantt", "Wapda Town", "Garden Town", "Shalimar", "Ferozepur Road"
                    ].map(loc => (
                      <SelectItem key={loc} value={loc.toLowerCase().replace(/\s+/g, "-")}>{loc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* ====================== COMPANY NAME ====================== */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-300 uppercase">Company Name</label>
                <Select>
                  <SelectTrigger className="w-full h-10 border-none rounded-sm text-sm font-normal text-gray-500 bg-white">
                    <SelectValue placeholder="Select Company" />
                  </SelectTrigger>
                  <SelectContent className="max-h-40 overflow-y-auto">
                    {[
                      "Titanium Agencies", "SJ Marketing", "MBM Marketing", "Alpha Realtors",
                      "Beta Estates", "Gamma Builders", "Delta Properties",
                      "Omega Realtors", "Prime Estates", "Skyline Developers"
                    ].map(comp => (
                      <SelectItem key={comp} value={comp.toLowerCase().replace(/\s+/g, "-")}>{comp}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <div className="mt-1 md:mt-0">
                <Button className="w-full h-10 bg-[#8B4513] hover:bg-[#5C3317] text-white font-bold text-sm flex items-center justify-center rounded-sm">
                  <Search className="w-4 h-4 mr-2" /> Search
                </Button>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Agencies Section */}
      <TitaniumAgencies />
      <FeaturedAgencies />
      <Footer />
    </div>
  )
}
