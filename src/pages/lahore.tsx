"use client"

import { useState, useEffect } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
// import { Link } from "react-router-dom"
import { Footer } from "@/components/landing-page/footer"
import { Link } from "react-router-dom"
import { Navbar } from "@/components/landing-page/navbar"
interface SearchParamsType {
  city: string
  location: string
  type: string
  area: string
  purpose: "buy" | "rent"
}

const cities = [
  "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Peshawar", "Multan",
  "Faisalabad", "Hyderabad", "Quetta", "Gujranwala", "Sialkot", "Sargodha",
  "Jhang", "Rahim Yar Khan", "Okara", "Winder", "Mehrabpur", "Dinga"
]

const locations: Record<string, string[]> = {
  Lahore: [
    "DHA Defence", "Bahria Town", "Gulberg", "Johar Town", "Canal Road",
    "Al Rehman Garden Phase 2", "Sui Gas Society Phase 2 - Block C",
    "DHA Phase 8 - Block Q", "Green Villas", "DHA Phase 4 - Block JJ",
    "Bharat Village", "Lake City Meadows Phase 1 - Block B", "Model Town",
    "Askari", "Valencia Housing Society", "Park View City",
    "Central Park Housing Scheme", "Beacon House Society", "LDA Avenue",
    "Wapda Town"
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
  "3 Marla","5 Marla","7 Marla","10 Marla","15 Marla","1 Kanal","2 Kanal","3 Kanal",
  "4 Kanal","5 Kanal","10 Kanal","1 Acre","2 Acres","5 Acres"
]

const propertyTypes = ["Houses", "Flats", "Plots", "Commercial Plots"]

const priceChartData = [
  { year: "2010", price: 1.2 },
  { year: "2012", price: 1.3 },
  { year: "2014", price: 1.6 },
  { year: "2016", price: 1.9 },
  { year: "2018", price: 2.5 },
  { year: "2020", price: 3.5 },
  { year: "2022", price: 4.2 },
  { year: "2024", price: 5.25 },
]

const topAreas = [
  {
    name: "DHA Defence",
    price: "8.85 Crore",
    pricePerSqFt: "22 Thousand",
    m3: "2%",
    m6: "3%",
    y1: "-0.7%",
    index: "522",
  },
  {
    name: "Bahria Town",
    price: "4.02 Crore",
    pricePerSqFt: "17 Thousand",
    m3: "-3%",
    m6: "-3%",
    y1: "-3%",
    index: "560",
  },
  {
    name: "Beacon House Society",
    price: "3.36 Crore",
    pricePerSqFt: "14 Thousand",
    m3: "6%",
    m6: "18%",
    y1: "37%",
    index: "259",
  },
  {
    name: "Central Park Housing Scheme",
    price: "2.75 Crore",
    pricePerSqFt: "16 Thousand",
    m3: "-0.3%",
    m6: "5%",
    y1: "9%",
    index: "350",
  },
  {
    name: "Park View City",
    price: "2.18 Crore",
    pricePerSqFt: "17 Thousand",
    m3: "-3%",
    m6: "-7%",
    y1: "9%",
    index: "241",
  },
  {
    name: "Johar Town",
    price: "4.29 Crore",
    pricePerSqFt: "21 Thousand",
    m3: "-1%",
    m6: "-0.3%",
    y1: "-0.7%",
    index: "605",
  },
  { name: "Askari", price: "6.35 Crore", pricePerSqFt: "22 Thousand", m3: "-0.6%", m6: "5%", y1: "5%", index: "596" },
  {
    name: "Park Avenue Housing Scheme",
    price: "1.3 Crore",
    pricePerSqFt: "12 Thousand",
    m3: "-13%",
    m6: "-28%",
    y1: "-57%",
    index: "182",
  },
  {
    name: "Al Rehman Garden",
    price: "2.04 Crore",
    pricePerSqFt: "17 Thousand",
    m3: "-2%",
    m6: "6%",
    y1: "2%",
    index: "287",
  },
  {
    name: "Bahria Orchard",
    price: "2.3 Crore",
    pricePerSqFt: "14 Thousand",
    m3: "-3%",
    m6: "5%",
    y1: "2%",
    index: "176",
  },
  {
    name: "LDA Avenue",
    price: "3.62 Crore",
    pricePerSqFt: "15 Thousand",
    m3: "-1%",
    m6: "-2%",
    y1: "6%",
    index: "255",
  },
  {
    name: "Wapda Town",
    price: "5.66 Crore",
    pricePerSqFt: "18 Thousand",
    m3: "-0.1%",
    m6: "-6%",
    y1: "5%",
    index: "536",
  },
  {
    name: "Valencia Housing Society",
    price: "7.92 Crore",
    pricePerSqFt: "18 Thousand",
    m3: "-0.4%",
    m6: "3%",
    y1: "9%",
    index: "721",
  },
  {
    name: "Model Town",
    price: "21.77 Crore",
    pricePerSqFt: "24 Thousand",
    m3: "2%",
    m6: "4%",
    y1: "18%",
    index: "530",
  },
  {
    name: "Sabzazar Scheme",
    price: "2.77 Crore",
    pricePerSqFt: "19 Thousand",
    m3: "-3%",
    m6: "-3%",
    y1: "-1%",
    index: "246",
  },
  {
    name: "Lake City Meadows",
    price: "4.98 Crore",
    pricePerSqFt: "17 Thousand",
    m3: "-2%",
    m6: "4%",
    y1: "11%",
    index: "619",
  },
  {
    name: "Paragon City",
    price: "3.5 Crore",
    pricePerSqFt: "19 Thousand",
    m3: "-0.7%",
    m6: "-0.8%",
    y1: "-2%",
    index: "497",
  },
]

export default function LahorePage() {
  const [searchParams, setSearchParams] = useState<SearchParamsType>({
    city: "Lahore",
    location: "",
    type: "Houses",
    area: "",
    purpose: "buy",
  })

  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      setSearchParams({
        city: (params.get("city") as string) || "Lahore",
        location: (params.get("location") as string) || "",
        type: (params.get("type") as string) || "Houses",
        area: (params.get("area") as string) || "",
        purpose: (params.get("purpose") as "buy" | "rent") || "buy",
      })
    }
  }, [])

  const handleCityChange = (city: string) => setSearchParams(prev => ({ ...prev, city, location: "" }))
  const handleLocationChange = (location: string) => setSearchParams(prev => ({ ...prev, location }))
  const handleTypeChange = (type: string) => setSearchParams(prev => ({ ...prev, type }))
  const handleAreaChange = (area: string) => setSearchParams(prev => ({ ...prev, area }))
  const handlePurposeChange = (purpose: "buy" | "rent") => setSearchParams(prev => ({ ...prev, purpose }))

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

      {/* Search Section */}
      <section className="bg-gradient-to-r from-blue-50 to-amber-50 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* City Dropdown */}
              <div className="relative">
                <label className="block text-xs font-semibold text-gray-700 mb-2">City</label>
                <button onClick={() => setOpenDropdown(openDropdown === "city" ? null : "city")}
                  className="w-full text-amber-700 font-medium flex items-center justify-between border-b-2 border-gray-200 pb-2 hover:border-amber-600">
                  {searchParams.city} <ChevronDown size={16}/>
                </button>
                {openDropdown === "city" && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-lg z-50 max-h-48 overflow-y-auto">
                    {cities.map(city => (
                      <button key={city} onClick={() => { handleCityChange(city); setOpenDropdown(null) }}
                        className="w-full text-left px-4 py-2 hover:bg-amber-50 text-gray-700 border-b last:border-b-0">
                        📍 {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Locations Dropdown */}
              <div className="relative">
                <label className="block text-xs font-semibold text-gray-700 mb-2">Locations</label>
                <button onClick={() => setOpenDropdown(openDropdown === "location" ? null : "location")}
                  className="w-full text-gray-400 font-medium flex items-center justify-between border-b-2 border-gray-200 pb-2 hover:border-amber-600">
                  {searchParams.location || "Select Location"} <ChevronDown size={16}/>
                </button>
                {openDropdown === "location" && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-lg z-50 max-h-48 overflow-y-auto">
                    {(locations[searchParams.city] || []).map(loc => (
                      <button key={loc} onClick={() => { handleLocationChange(loc); setOpenDropdown(null) }}
                        className="w-full text-left px-4 py-2 hover:bg-amber-50 text-gray-700 border-b last:border-b-0">
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Purpose Toggle */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Purpose</label>
                <div className="flex gap-2">
                  {["buy","rent"].map(p => (
                    <button key={p} onClick={() => handlePurposeChange(p as "buy"|"rent")}
                      className={`px-3 py-1 text-sm rounded transition-all ${searchParams.purpose === p ? "bg-amber-600 text-white" : "border text-gray-600 hover:bg-gray-50"}`}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Type Dropdown */}
              <div className="relative">
                <label className="block text-xs font-semibold text-gray-700 mb-2">Property Type</label>
                <button onClick={() => setOpenDropdown(openDropdown === "type" ? null : "type")}
                  className="w-full text-amber-700 font-medium flex items-center justify-between border-b-2 border-gray-200 pb-2 hover:border-amber-600">
                  {searchParams.type} <ChevronDown size={16}/>
                </button>
                {openDropdown === "type" && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-lg z-50 max-h-48 overflow-y-auto">
                    {propertyTypes.map(type => (
                      <button key={type} onClick={() => { handleTypeChange(type); setOpenDropdown(null) }}
                        className="w-full text-left px-4 py-2 hover:bg-amber-50 text-gray-700 border-b last:border-b-0">{type}</button>
                    ))}
                  </div>
                )}
              </div>

              {/* Area Size Dropdown */}
              <div className="relative">
                <label className="block text-xs font-semibold text-gray-700 mb-2">Area Size</label>
                <button onClick={() => setOpenDropdown(openDropdown === "area" ? null : "area")}
                  className="w-full text-gray-400 font-medium flex items-center justify-between border-b-2 border-gray-200 pb-2 hover:border-amber-600">
                  {searchParams.area || "Select Area Size"} <ChevronDown size={16}/>
                </button>
                {openDropdown === "area" && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-lg z-50 max-h-48 overflow-y-auto">
                    {areaSizes.map(size => (
                      <button key={size} onClick={() => { handleAreaChange(size); setOpenDropdown(null) }}
                        className="w-full text-left px-4 py-2 hover:bg-amber-50 text-gray-700 border-b last:border-b-0">{size}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Price trends of {searchParams.type} in {searchParams.city}
          </h2>

          {/* Chart + Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2 bg-white border rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Price Change Graph</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={priceChartData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#b45309" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#b45309" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                  <XAxis dataKey="year"/>
                  <YAxis/>
                  <Tooltip/>
                  <Area type="monotone" dataKey="price" stroke="#b45309" fillOpacity={1} fill="url(#colorPrice)"/>
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-600 text-center mt-4">Price - All Sizes</p>
            </div>

            <div className="bg-white border rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Average {searchParams.type} Price in Sep 2025</h3>
              <div className="mb-6">
                <div className="text-3xl font-bold text-amber-600 mb-2">PKR 5.25 Crore</div>
                <div className="text-sm text-gray-600 mb-4">
                  <div className="text-amber-600 font-medium mb-1">▲ 441% since Dec, 2010</div>
                </div>
              </div>

              <h4 className="font-bold text-gray-900 mb-3">Historical Price</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">● 6 Months Ago</span>
                  <div className="flex items-center gap-2"><span className="font-medium">PKR 5.39 Crore</span><span className="text-red-600 text-xs">▼ 3%</span></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">● 1 Year Ago</span>
                  <div className="flex items-center gap-2"><span className="font-medium">PKR 5.41 Crore</span><span className="text-red-600 text-xs">▼ 3%</span></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">● 2 Years Ago</span>
                  <div className="flex items-center gap-2"><span className="font-medium">PKR 4.91 Crore</span><span className="text-amber-600 text-xs">▲ 7%</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* Top Areas Table */}
          <div className="bg-white border rounded-lg overflow-hidden">
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold text-gray-900">Top Areas within {searchParams.city}</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Title</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Price</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Price/Sq. ft.</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">3 months</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">6 months</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">1 Year</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Index</th>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {topAreas.map((area, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{area.name}</td>
                                            <td className="px-6 py-4 font-medium text-gray-900">{area.name}</td>
                      <td className="px-6 py-4">{area.price}</td>
                      <td className="px-6 py-4">{area.pricePerSqFt}</td>
                      <td className={`px-6 py-4 ${area.m3.startsWith("▲") ? "text-green-600" : "text-red-600"}`}>{area.m3}</td>
                      <td className={`px-6 py-4 ${area.m6.startsWith("▲") ? "text-green-600" : "text-red-600"}`}>{area.m6}</td>
                      <td className={`px-6 py-4 ${area.y1.startsWith("▲") ? "text-green-600" : "text-red-600"}`}>{area.y1}</td>
                      <td className="px-6 py-4">{area.index}</td>
                      <td className="px-6 py-4 text-center">
                        <button className="text-amber-600 hover:underline flex items-center gap-1">
                          Details <ChevronRight size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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

            <details className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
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
      < Footer />

    </div>
  )
}


