"use client"

import { useState } from "react"
import { ChevronDown, Search } from "lucide-react"
import { LineChart, Line, ResponsiveContainer } from "recharts"
import { Link } from "react-router-dom"
import { Navbar } from "@/components/landing-page/navbar"
import { Footer } from "@/components/landing-page/footer"


const housesData = [
  {
    area: "DHA Defence",
    city: "Lahore",
    price: "8.85 Crore",
    trend: -6,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 80 }, { v: 78 }, { v: 75 }, { v: 72 }, { v: 70 }],
  },
  {
    area: "DHA Defence",
    city: "Karachi",
    price: "18.4 Crore",
    trend: 12,
    change: "since last year",
    chart: "down",
    priceChart: [{ v: 100 }, { v: 101 }, { v: 100 }, { v: 102 }, { v: 101 }],
  },
  {
    area: "Bahria Town",
    city: "Lahore",
    price: "4.02 Crore",
    trend: -3,
    change: "since last year",
    chart: "down",
    priceChart: [{ v: 50 }, { v: 48 }, { v: 45 }, { v: 42 }, { v: 40 }],
  },
  {
    area: "Bahria Town Rawalpindi",
    city: "Rawalpindi",
    price: "4.48 Crore",
    trend: -8,
    change: "since last year",
    chart: "down",
    priceChart: [{ v: 60 }, { v: 58 }, { v: 55 }, { v: 52 }, { v: 50 }],
  },
  {
    area: "Bahria Town Karachi",
    city: "Karachi",
    price: "2.34 Crore",
    trend: -2,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 40 }, { v: 38 }, { v: 35 }, { v: 32 }, { v: 30 }],
  },
  {
    area: "Beacon House Society",
    city: "Lahore",
    price: "3.36 Crore",
    trend: 37,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 20 }, { v: 22 }, { v: 25 }, { v: 28 }, { v: 30 }],
  },
]

const plotsData = [
  {
    area: "Etihad Town",
    city: "Lahore",
    price: "3.84 Crore",
    trend: 3,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 60 }, { v: 62 }, { v: 65 }, { v: 68 }, { v: 72 }],
  },
  {
    area: "DHA Phase 5",
    city: "Islamabad",
    price: "12.5 Crore",
    trend: 8,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 90 }, { v: 95 }, { v: 100 }, { v: 105 }, { v: 110 }],
  },
  {
    area: "Scheme 33",
    city: "Karachi",
    price: "5.2 Crore",
    trend: 15,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 40 }, { v: 45 }, { v: 50 }, { v: 55 }, { v: 60 }],
  },
  {
    area: "Blue World City",
    city: "Islamabad",
    price: "2.75 Crore",
    trend: 22,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 30 }, { v: 35 }, { v: 40 }, { v: 45 }, { v: 50 }],
  },
  {
    area: "New City Paradise",
    city: "Lahore",
    price: "1.95 Crore",
    trend: 18,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 20 }, { v: 25 }, { v: 30 }, { v: 35 }, { v: 40 }],
  },
  {
    area: "Bahria Enclave",
    city: "Rawalpindi",
    price: "6.5 Crore",
    trend: 5,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 70 }, { v: 72 }, { v: 75 }, { v: 78 }, { v: 82 }],
  },
]

const commercialData = [
  {
    area: "Clifton",
    city: "Karachi",
    price: "50 Crore",
    trend: 25,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 80 }, { v: 85 }, { v: 90 }, { v: 95 }, { v: 100 }],
  },
  {
    area: "Mall Road",
    city: "Lahore",
    price: "35.5 Crore",
    trend: 18,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 70 }, { v: 75 }, { v: 80 }, { v: 85 }, { v: 90 }],
  },
  {
    area: "Jinnah Avenue",
    city: "Islamabad",
    price: "28 Crore",
    trend: 12,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 60 }, { v: 65 }, { v: 70 }, { v: 75 }, { v: 80 }],
  },
  {
    area: "Gulshan-e-Iqbal",
    city: "Karachi",
    price: "22.5 Crore",
    trend: 8,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 50 }, { v: 53 }, { v: 56 }, { v: 59 }, { v: 62 }],
  },
  {
    area: "Blue Area",
    city: "Islamabad",
    price: "45 Crore",
    trend: 20,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 75 }, { v: 80 }, { v: 85 }, { v: 90 }, { v: 95 }],
  },
  {
    area: "F-10 Commercial",
    city: "Islamabad",
    price: "38 Crore",
    trend: 15,
    change: "since last year",
    chart: "up",
    priceChart: [{ v: 65 }, { v: 70 }, { v: 75 }, { v: 80 }, { v: 85 }],
  },
]

const cities = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Peshawar",
  "Multan",
  "Faisalabad",
  "Hyderabad",
  "Quetta",
  "Gujranwala",
  "Sialkot",
  "Sargodha",
  "Jhang",
  "Rahim Yar Khan",
  "Okara",
  "Winder",
  "Mehrabpur",
  "Dinga",
]

const locations = {
  Lahore: [
    "DHA Defence",
    "Bahria Town",
    "Gulberg",
    "Johar Town",
    "Canal Road",
    "Al Rehman Garden Phase 2",
    "Sui Gas Society Phase 2 - Block C",
    "DHA Phase 8 - Block Q",
    "Green Villas",
    "DHA Phase 4 - Block JJ",
    "Bharat Village",
    "Lake City Meadows Phase 1 - Block B",
    "Model Town",
    "Askari",
    "Valencia Housing Society",
    "Park View City",
    "Central Park Housing Scheme",
    "Beacon House Society",
    "LDA Avenue",
    "Wapda Town",
  ],
  Karachi: [
    "Clifton",
    "Gulshan-e-Iqbal",
    "Scheme 33",
    "DHA Phase 5",
    "KDA",
    "PECHS",
    "Bukhari Commercial",
    "Federal B Area",
    "Sector 17-A",
    "Malir",
  ],
  Islamabad: [
    "F-11",
    "G-11",
    "F-10 Commercial",
    "Blue Area",
    "Jinnah Avenue",
    "F-16",
    "G-16",
    "E-11",
    "Soan Garden",
    "Bahria Enclave",
  ],
  Rawalpindi: [
    "Bahria Town",
    "Bahria Enclave",
    "Garrison",
    "Westridge",
    "Tarnol",
    "Adiala",
    "Chakbeli Road",
    "Murree Road",
  ],
  Peshawar: ["Hayatabad", "DHA Peshawar", "Cant", "Gulbahar", "Shalimar", "Kohat Road"],
  Multan: ["Model Town", "Cantonment", "Cantt", "Gulgasht", "New City"],
  Faisalabad: ["Millat Road", "Sadar Bazar", "Ali Pur", "Kohinoor City"],
  Hyderabad: ["Latifabad", "Qasimabad", "Mini Market"],
  Quetta: ["Zarghoon Road", "Bakhtabad", "Jinnah Town"],
  Gujranwala: ["Canal Road", "Allama Iqbal Town", "Waris Garden"],
  Sialkot: ["Model Town", "Windsor Park"],
  Sargodha: ["Shoaib Alam", "Malik Park"],
  Jhang: ["Noor Pur Road"],
  "Rahim Yar Khan": ["Rahim Pur"],
  Okara: ["Okara City"],
  Winder: ["Winder Town"],
  Mehrabpur: ["Mehrabpur City"],
  Dinga: ["Dinga Town"],
}

const areaSizes = [
  "3 Marla",
  "5 Marla",
  "7 Marla",
  "10 Marla",
  "15 Marla",
  "1 Kanal",
  "2 Kanal",
  "3 Kanal",
  "4 Kanal",
  "5 Kanal",
  "10 Kanal",
  "1 Acre",
  "2 Acres",
  "5 Acres",
]

const propertyTypes = ["Houses", "Flats", "Plots", "Commercial Plots"]

const topGainers = [
  { name: "Mir Hussainabad - Phase 3, Hyderabad", type: "Residential Plot", change: "92%", price: "3.75 Crore" },
  { name: "Rehmat Ullah Town, Okara", type: "Houses", change: "90%", price: "2.76 Crore" },
  { name: "Scheme 33 - Sector 51-A, Karachi", type: "Commercial Plots", change: "86%", price: "1.67 Arab" },
  { name: "Grand City Sector A, Kharian", type: "Residential Plot", change: "86%", price: "52.26 Lakh" },
  { name: "Services Colony, Sargodha", type: "Houses", change: "85%", price: "1.31 Crore" },
]

const topLosers = [
  { name: "Eden, Lahore", type: "Commercial Plots", change: "-43%", price: "2.68 Crore" },
  { name: "Bahria Town Phase 8 Extension, Rawalpindi", type: "Residential Plot", change: "-38%", price: "19.85 Lakh" },
  {
    name: "Citi Housing Phase 2 Sargodha Road, Faisalabad",
    type: "Residential Plot",
    change: "-38%",
    price: "58.89 Lakh",
  },
  { name: "DHA Defence Phase 9, Islamabad", type: "Residential Plot", change: "-37%", price: "1.27 Crore" },
  { name: "PECHS, Karachi", type: "Residential Plot", change: "-37%", price: "26.4 Crore" },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<"houses" | "plots" | "commercial">("houses")
  const [purpose, setPurpose] = useState<"buy" | "rent">("buy")
  const [selectedCity, setSelectedCity] = useState("Lahore")
  const [selectedLocation, setSelectedLocation] = useState("")
  const [selectedAreaSize, setSelectedAreaSize] = useState("")
  const [selectedPropertyType, setSelectedPropertyType] = useState("Houses")
  const [openDropdown, setOpenDropdown] = useState<"city" | "location" | "type" | "area" | null>(null)

  const getPriceData = () => {
    switch (activeTab) {
      case "plots":
        return plotsData
      case "commercial":
        return commercialData
      default:
        return housesData
    }
  }

  const priceData = getPriceData()

  return (
    <div className="min-h-screen bg-white">

        <Navbar />
      {/* Main Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-[60px] flex items-center">
          <Link to="/" className="flex items-center gap-2 mr-8">
            <div className="bg-[#5D4037] text-white w-8 h-8 flex items-center justify-center rounded-sm font-bold text-xl">
              U
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-bold text-[#5D4037] tracking-tighter">
                UrbanEstateHub
              </span>
              <span className="text-[8px] text-gray-500 tracking-widest uppercase">
                Har Pata, Humain Pata Hai
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-[11px] font-bold text-gray-500 uppercase tracking-wide h-full">
            <Link
              to="/"
              className="hover:text-[#5D4037] cursor-pointer h-full flex items-center"
            >
              Buy
            </Link>
            <div className="h-4 w-px bg-gray-300 mx-1"></div>
            <Link
              to="/"
              className="hover:text-[#5D4037] cursor-pointer h-full flex items-center"
            >
              Rent
            </Link>
            <div className="h-4 w-px bg-gray-300 mx-1"></div>
            <Link
              to="/"
              className="hover:text-[#5D4037] cursor-pointer h-full flex items-center"
            >
              Agents
            </Link>
            <div className="h-4 w-px bg-gray-300 mx-1"></div>
            <span className="cursor-pointer h-full flex items-center border-b-2 border-[#5D4037] text-[#5D4037]">
              New Projects
            </span>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="py-12 md:py-16 relative overflow-hidden"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=400&width=1200&query=beautiful%20modern%20house%20and%20flat%20exterior%20architecture)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/90 to-amber-50/90"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Property Price Trends and Index by UrbanEstateHub
            </h1>
            <p className="text-gray-600">
              Explore the latest price trends and index across various cities and localities in Pakistan
            </p>
          </div>

          {/* Search Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-wrap gap-4 mb-6">
              <button
                onClick={() => setPurpose("buy")}
                className={`px-6 py-2 border-2 rounded-full transition-all ${
                  purpose === "buy"
                    ? "border-amber-600 bg-amber-50 text-amber-700 font-semibold"
                    : "border-gray-300 text-gray-600 hover:bg-gray-50"
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setPurpose("rent")}
                className={`px-6 py-2 border-2 rounded-full transition-all ${
                  purpose === "rent"
                    ? "border-amber-600 bg-amber-50 text-amber-700 font-semibold"
                    : "border-gray-300 text-gray-600 hover:bg-gray-50"
                }`}
              >
                Rent
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* City Dropdown */}
              <div className="relative">
                <label className="block text-xs font-semibold text-gray-700 mb-2">City</label>
                <button
                  onClick={() => setOpenDropdown(openDropdown === "city" ? null : "city")}
                  className="w-full text-amber-900 font-medium flex items-center justify-between border-b-2 border-gray-200 pb-2 hover:border-amber-900"
                >
                  {selectedCity}
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "city" && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-lg z-50 max-h-48 overflow-y-auto">
                    {cities.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city)
                          setSelectedLocation("")
                          setOpenDropdown(null)
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-amber-50 text-gray-700 flex items-center gap-2 border-b last:border-b-0"
                      >
                        📍 {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Location Dropdown */}
<div className="relative">
  <label className="block text-xs font-semibold text-gray-700 mb-2">Locations</label>
  <button
    onClick={() => setOpenDropdown(openDropdown === "location" ? null : "location")}
    className="w-full text-gray-400 font-medium flex items-center justify-between border-b-2 border-gray-200 pb-2 hover:border-amber-600"
  >
    {selectedLocation || "Select Location"}
    <ChevronDown size={16} />
  </button>
  {openDropdown === "location" && (
    <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-lg z-50 max-h-48 overflow-y-auto">
      {(locations[selectedCity as keyof typeof locations]?.map((location) => (
  <button
    key={location}
    onClick={() => {
      setSelectedLocation(location)
      setOpenDropdown(null)
    }}
    className="w-full text-left px-4 py-2 hover:bg-amber-50 text-gray-700 border-b last:border-b-0"
  >
    {location}
  </button>
)))}

    </div>
  )}
</div>

              {/* Property Type Dropdown */}
              <div className="relative">
                <label className="block text-xs font-semibold text-gray-700 mb-2">Property Type</label>
                <button
                  onClick={() => setOpenDropdown(openDropdown === "type" ? null : "type")}
                  className="w-full text-amber-900 font-medium flex items-center justify-between border-b-2 border-gray-200 pb-2 hover:border-amber-900"
                >
                  {selectedPropertyType}
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "type" && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-lg z-50 max-h-48 overflow-y-auto">
                    {propertyTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          setSelectedPropertyType(type)
                          setOpenDropdown(null)
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-amber-50 text-gray-700 border-b last:border-b-0"
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Area Size Dropdown */}
              <div className="relative">
                <label className="block text-xs font-semibold text-gray-700 mb-2">Area Size</label>
                <button
                  onClick={() => setOpenDropdown(openDropdown === "area" ? null : "area")}
                  className="w-full text-gray-400 font-medium flex items-center justify-between border-b-2 border-gray-200 pb-2 hover:border-amber-600"
                >
                  {selectedAreaSize || "Select Area Size"}
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "area" && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-lg z-50 max-h-48 overflow-y-auto">
                    {areaSizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => {
                          setSelectedAreaSize(size)
                          setOpenDropdown(null)
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-amber-50 text-gray-700 border-b last:border-b-0"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* View Button */}
              <Link
                to={`/lahore?city=${selectedCity}&location=${selectedLocation}&type=${selectedPropertyType}&area=${selectedAreaSize}&purpose=${purpose}`}
              >
                <button className="w-full bg-amber-900 text-white py-2 rounded font-medium hover:bg-amber-900 flex items-center justify-center gap-2 h-10 mt-6">
                  <Search size={18} />
                  View
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Price Trends Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Average Property Prices in Most Popular Societies Across Pakistan
          </h2>

          {/* Tabs - Tab switching now changes displayed data */}
          <div className="flex gap-6 mb-8 border-b">
            <button
              onClick={() => setActiveTab("houses")}
              className={`pb-3 font-medium transition-colors ${activeTab === "houses" ? "text-amber-900 border-b-2 border-amber-900" : "text-gray-600"}`}
            >
              🏠 Houses
            </button>
            <button
              onClick={() => setActiveTab("plots")}
              className={`pb-3 font-medium transition-colors ${activeTab === "plots" ? "text-amber-900 border-b-2 border-amber-900" : "text-gray-600"}`}
            >
              📍 Plots
            </button>
            <button
              onClick={() => setActiveTab("commercial")}
              className={`pb-3 font-medium transition-colors ${activeTab === "commercial" ? "text-amber-900 border-b-2 border-amber-900" : "text-gray-600"}`}
            >
              🏢 Commercial Plots
            </button>
          </div>

          {/* Price Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {priceData.map((item, idx) => (
              <div key={idx} className="bg-white border rounded-lg p-4 hover:shadow-lg transition">
                <h3 className="font-semibold text-sm text-gray-900 mb-1">{item.area}</h3>
                <p className="text-xs text-gray-600 mb-3">{item.city}</p>
                <div className="h-12 mb-3">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={item.priceChart}>
                      <Line
                        type="monotone"
                        dataKey="v"
                        stroke={item.trend < 0 ? "#ef4444" : "#b45309"}
                        dot={false}
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="font-bold text-sm text-gray-900 mb-1">PKR {item.price}</div>
                <div
                  className={`text-xs font-medium flex items-center gap-1 ${item.trend < 0 ? "text-red-600" : "text-amber-600"}`}
                >
                  <span>
                    {item.trend < 0 ? "▼" : "▲"} {Math.abs(item.trend)}%
                  </span>
                  <span className="text-gray-500">{item.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Overview Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Market Overview of Pakistan</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Top Gainers */}
            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">✓</div>
                <h3 className="text-lg font-bold">Top Gainers</h3>
                <span className="text-xs text-gray-500">Nov 2025</span>
              </div>

              <div className="space-y-4">
                {topGainers.map((item, idx) => (
                  <div key={idx} className="pb-4 border-b last:border-b-0">
                    <div className="font-medium text-sm text-gray-900">{item.name}</div>
                    <div className="text-xs text-gray-600 flex items-center gap-2 my-1">
                      <span>📋</span> {item.type}
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-amber-900 font-bold text-sm">▲ {item.change}</div>
                      <div className="text-gray-900 font-medium text-sm">{item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Losers */}
            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">✕</div>
                <h3 className="text-lg font-bold">Top Losers</h3>
                <span className="text-xs text-gray-500">Nov 2025</span>
              </div>

              <div className="space-y-4">
                {topLosers.map((item, idx) => (
                  <div key={idx} className="pb-4 border-b last:border-b-0">
                    <div className="font-medium text-sm text-gray-900">{item.name}</div>
                    <div className="text-xs text-gray-600 flex items-center gap-2 my-1">
                      <span>📋</span> {item.type}
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-red-600 font-bold text-sm">▼ {item.change}</div>
                      <div className="text-gray-900 font-medium text-sm">{item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions (FAQs)</h2>

          <div className="space-y-4">
            <details className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
              <summary className="font-medium text-gray-900">What is Zameen Index?</summary>
              <p className="text-gray-600 text-sm mt-3">
                Zameen Index is a real estate index that measures the performance of the real estate sector in Pakistan.
                It provides comprehensive data and historical trends of property prices in different societies and
                cities in Pakistan.
              </p>
            </details>

            <details className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50" >
              <summary className="font-medium text-gray-900">What kind of data does Zameen Index provide?</summary>
              <p className="text-gray-600 text-sm mt-3">
                Zameen Index provides a wide range of data on the real estate market in Pakistan, including property
                prices, trends & market conditions. The index and prices are available for different types of
                properties, including houses, plots, and residential properties.
              </p>
            </details>

            <details className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
              <summary className="font-medium text-gray-900">Is Zameen Index reliable?</summary>
              <p className="text-gray-600 text-sm mt-3">
                Yes, Zameen Index is reliable as it uses a robust methodology to collect and analyze data from different
                sources. The index is updated regularly to reflect the latest trends and changes in the real estate
                market in Pakistan.
              </p>
            </details>

            <details className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
              <summary className="font-medium text-gray-900">
                Can I use Zameen Index to make investment decisions?
              </summary>
              <p className="text-gray-600 text-sm mt-3">
                Yes, Zameen Index can help you make informed investment decisions in the real estate market of Pakistan.
                The index provides valuable insights into market conditions, trends, and prices, which can help you
                identify potential investment opportunities.
              </p>
            </details>

            <details className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
              <summary className="font-medium text-gray-900">How frequently is Zameen Index updated?</summary>
              <p className="text-gray-600 text-sm mt-3">
                Zameen Index is updated on a regular basis, which means that the index provides the latest data and
                analysis of the real estate market in Pakistan.
              </p>
            </details>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
