"use client"

import { useState } from "react"
import { Search, Home, Settings, User, Plus, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import { Footer } from "@/components/landing-page/footer"
import { Link } from "react-router-dom"

interface ConstructionCost {
  material: string
  cost: number
  unit: string
}

const constructionCosts: Record<string, ConstructionCost> = {
  cement: { material: "Cement", cost: 680, unit: "per bag" },
  steel: { material: "Steel", cost: 250000, unit: "per ton" },
  sand: { material: "Sand", cost: 4000, unit: "per truck" },
  bricks: { material: "Bricks", cost: 120, unit: "per 100 bricks" },
  labor: { material: "Labour Cost", cost: 2000, unit: "per sqft" },
}

export default function ConstructionCostCalculatorPage() {
  const [city, setCity] = useState("Lahore")
  const [areaSize, setAreaSize] = useState("")
  const [areaUnit, setAreaUnit] = useState("marla")
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null)

  const cities = [
    "Lahore",
    "Karachi",
    "Islamabad",
    "Rawalpindi",
    "Faisalabad",
    "Multan",
    "Peshawar",
    "Quetta",
    "Hyderabad",
    "Sialkot",
  ]

  const areaUnits = [
    { value: "marla", label: "Marla", sqftMultiplier: 225 },
    { value: "kanal", label: "Kanal", sqftMultiplier: 4500 },
    { value: "sqft", label: "Square Feet", sqftMultiplier: 1 },
    { value: "sqm", label: "Square Meter", sqftMultiplier: 10.764 },
    { value: "sqyard", label: "Square Yard", sqftMultiplier: 9 },
    { value: "acre", label: "Acre", sqftMultiplier: 43560 },
  ]

  const calculateCost = () => {
    if (!areaSize || isNaN(Number.parseFloat(areaSize))) {
      alert("Please enter a valid area size")
      return
    }

    const selectedUnit = areaUnits.find((unit) => unit.value === areaUnit)
    const areaSqft = Number.parseFloat(areaSize) * (selectedUnit?.sqftMultiplier || 1)

    // Base cost calculation: 2000 per sqft for labor + materials
    const baseCost = areaSqft * 2000

    // City-based adjustment (rough estimates)
    const cityMultipliers: Record<string, number> = {
      Lahore: 1,
      Karachi: 1.15,
      Islamabad: 1.2,
      Rawalpindi: 0.95,
      Faisalabad: 0.9,
      Multan: 0.85,
      Peshawar: 0.88,
      Quetta: 0.8,
      Hyderabad: 0.92,
      Sialkot: 0.87,
    }

    const adjustedCost = baseCost * (cityMultipliers[city] || 1)
    setEstimatedCost(Math.round(adjustedCost))
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-sm bg-[#fcfaf8]">
      {/* Top Bar */}
      <div className="bg-[#5D4037] text-white py-1.5 px-4 text-[11px] font-bold hidden lg:flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link to ="/" className="hover:text-gray-200">
            <Home className="h-4 w-4" />
          </Link>
          <Link to ="#" className="hover:text-gray-200 uppercase tracking-wide">
            Properties
          </Link>
          <Link to ="#" className="hover:text-gray-200 uppercase tracking-wide">
            Plot Finder
          </Link>
          <Link to ="#" className="hover:text-gray-200 uppercase tracking-wide">
            Area Guides
          </Link>
          <Link to ="#" className="hover:text-gray-200 uppercase tracking-wide">
            Blog
          </Link>
          <Link to ="#" className="hover:text-gray-200 uppercase tracking-wide">
            Maps
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Property ID"
              className="bg-transparent border border-white/50 rounded-l px-2 py-0.5 text-white placeholder:text-white/70 w-24 focus:outline-none focus:border-white text-[10px] h-7"
            />
            <button className="bg-transparent border border-l-0 border-white/50 rounded-r px-1.5 h-7 hover:bg-white/10">
              <Search className="h-3 w-3 text-white" />
            </button>
          </div>
          <Link to ="/login">
            <Button
              size="sm"
              className="h-7 bg-white text-[#5D4037] hover:bg-gray-100 font-bold text-[11px] px-3 rounded flex items-center"
            >
              <Plus className="h-3 w-3 mr-1" /> Add Property
            </Button>
          </Link>
          <Settings className="h-4 w-4 cursor-pointer hover:text-gray-200" />
          <User className="h-4 w-4 cursor-pointer hover:text-gray-200" />
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-[60px] flex items-center">
          <Link to ="/" className="flex items-center gap-2 mr-8">
            <div className="bg-[#5D4037] text-white w-8 h-8 flex items-center justify-center rounded-sm font-bold text-xl">
              U
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-bold text-[#5D4037] tracking-tighter">UrbanEstateHub</span>
              <span className="text-[8px] text-gray-500 tracking-widest uppercase">Har Pata, Humain Pata Hai</span>
            </div>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[400px] w-full bg-gradient-to-r from-[#8D6E59] to-[#5D4037] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <svg className="absolute right-0 top-0 w-96 h-96 text-[#6D4C41] opacity-20" viewBox="0 0 200 200">
            <rect x="40" y="60" width="120" height="100" fill="currentColor" />
            <polygon points="100,20 160,60 160,160 40,160 40,60" fill="currentColor" />
            <polygon points="100,20 160,60" fill="currentColor" opacity="0.5" />
          </svg>
        </div>

        <div className="relative z-10 w-full max-w-[800px] px-4 flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-4">
            <Calculator className="w-8 h-8 text-white" />
            <h1 className="text-white text-3xl font-bold">Construction Cost Calculator</h1>
          </div>
          <p className="text-white/90 text-lg">
            Get an accurate estimate of construction costs for your project in any Pakistani city
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-12 bg-[#fcfaf8]">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* City Selection */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                <Select value={city} onValueChange={setCity}>
                  <SelectTrigger className="w-full h-11 border-gray-300">
                    <span>{city}</span>
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Area Unit Selection */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Area Unit</label>
                <Select value={areaUnit} onValueChange={setAreaUnit}>
                  <SelectTrigger className="w-full h-11 border-gray-300">
                    <span>{areaUnits.find((u) => u.value === areaUnit)?.label}</span>
                  </SelectTrigger>
                  <SelectContent>
                    {areaUnits.map((unit) => (
                      <SelectItem key={unit.value} value={unit.value}>
                        {unit.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Area Size Input */}
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Area Size</label>
                <Input
                  type="number"
                  placeholder="Enter area size"
                  value={areaSize}
                  onChange={(e) => setAreaSize(e.target.value)}
                  className="w-full h-11 border-gray-300"
                />
              </div>
            </div>

            {/* Calculate Button */}
            <Button
              onClick={calculateCost}
              className="w-full h-11 bg-[#5D4037] hover:bg-[#4E342E] text-white font-bold uppercase rounded-lg transition-all duration-200 hover:shadow-lg"
            >
              Calculate Cost
            </Button>

            {/* Results */}
            {estimatedCost && (
              <div className="mt-8 p-6 bg-gradient-to-r from-[#8D6E63] to-[#5D4037] rounded-lg">
                <p className="text-white/80 text-sm mb-2">Estimated Construction Cost</p>
                <p className="text-white text-3xl font-bold">PKR {estimatedCost.toLocaleString("en-PK")}</p>
                <p className="text-white/70 text-xs mt-2">
                  Based on {areaSize} {areaUnits.find((u) => u.value === areaUnit)?.label?.toLowerCase()} in {city}
                </p>
              </div>
            )}

            {/* Cost Breakdown */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Material & Labor Breakdown</h3>
              <div className="space-y-3">
                {Object.values(constructionCosts).map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700 font-medium">{item.material}</span>
                    <span className="text-sm text-gray-600">
                      PKR {item.cost.toLocaleString("en-PK")} {item.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
