"use client"

import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"

const popularSocieties = [
  "Al Rehman Garden Phase 2",
  "Sui Gas Society Phase 2 - Block C",
  "DHA Phase 8 - Block Q",
  "DHA Phase 4 - Block JJ",
  "Lake City Meadows Phase 1 - Block B",
  "Wapda Town Phase 2 - Block P1",
]


const allCities = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
  "Hyderabad",
  "Bahawalpur",
  "Sargodha",
  "Sukkur",
  "Larkana",
  "Sheikhupura",
  "Rahim Yar Khan",
  "Jhang",
  "Dera Ghazi Khan",
  "Gujrat",
  "Sahiwal",
  "Wah Cantonment",
  "Mardan",
  "Kasur",
  "Mingora",
  "Nawabshah",
  "Chiniot",
  "Kotri",
  "Kāmoke",
  "Hafizabad",
  "Sadiqabad",
  "Mirpur Khas",
  "Burewala",
  "Kohat",
  "Khanewal",
  "Dera Ismail Khan",
  "Turbat",
  "Muzaffargarh",
  "Abbottabad",
  "Mandi Bahauddin",
  "Shikarpur",
  "Jacobabad",
  "Jhelum",
  "Khanpur",
  "Khairpur",
  "Khuzdar",
  "Pakpattan",
  "Tando Allahyar",
]

export function AreaGuidesSearch() {
  const [selectedCity, setSelectedCity] = useState("Karachi")
  const [societySearch, setSocietySearch] = useState("")
  const [showSocietyDropdown, setShowSocietyDropdown] = useState(false)

//   const handleReset = () => {
//     setSelectedCity("Karachi")
//     setSocietySearch("")
//     setShowSocietyDropdown(false)
//   }

  const handleSearch = () => {
    console.log("[v0] Searching for:", { city: selectedCity, society: societySearch })
    setShowSocietyDropdown(false)
  }

  return (
    <section
  className="relative py-16 bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('/Featured-Agencies/284663758-400x300.jpeg')" }}
>
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-3">Explore Societies in Pakistan</h1>
        <p className="text-center text-gray-600 mb-8">
          Zameen provides you with a vibe of what every day looks like in different housing societies of Pakistan
        </p>

        {/* Search Box */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex gap-3 items-end">
            {/* City Dropdown */}
            <div className="w-[200px]">
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">City</label>
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="h-12 bg-gray-50 border-gray-200 rounded">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-[350px]">
                  <div className="sticky top-0 bg-white p-2 text-xs font-bold text-gray-500 uppercase border-b">
                    Popular Cities
                  </div>
                  <div className="border-t my-1"></div>
                  <div className="max-h-[150px] overflow-y-auto scrollbar-thin scrollbar-thumb-primary scrollbar-track-gray-100">
                    {allCities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </div>
                </SelectContent>
              </Select>
            </div>

            {/* Society Search */}
            <div className="flex-1 relative">
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Society</label>
              <div className="relative">
                <Input
                  placeholder="Search Societies"
                  value={societySearch}
                  onChange={(e) => setSocietySearch(e.target.value)}
                  onFocus={() => setShowSocietyDropdown(true)}
                  className="h-12 bg-gray-50 border-gray-200 rounded pr-10"
                />
                {societySearch && (
                  <button
                    onClick={() => setSocietySearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                {showSocietyDropdown && societySearch === "" && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded shadow-lg z-20">
                    <div className="flex items-center justify-between p-2 bg-gray-50 border-b sticky top-0">
                      <span className="text-xs font-bold text-gray-500 uppercase">Popular Societies</span>
                      <button
                        onClick={() => setShowSocietyDropdown(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-primary scrollbar-track-gray-100">
                      {popularSocieties.map((society) => (
                        <div
                          key={society}
                          className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer text-sm text-gray-700 flex items-center gap-2"
                          onClick={() => {
                            setSocietySearch(society)
                            setShowSocietyDropdown(false)
                          }}
                        >
                          <span className="text-primary">↗</span>
                          {society}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Search Button */}
            <Button
              onClick={handleSearch}
              className="h-12 px-8 bg-primary hover:bg-primary/90 text-white font-bold rounded"
            >
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
