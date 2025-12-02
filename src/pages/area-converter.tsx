"use client"

import { useState } from "react"
import { Footer } from "@/components/landing-page/footer"
import { Link } from "react-router-dom"
import { Navbar } from "@/components/landing-page/navbar"
// import { ChevronLeft } from "lucide-react"

interface AreaConverterProps {
  onNavigateToTrends: () => void
}

const UNITS = ["Marla", "Kanal", "Square Feet", "Square Meter", "Square Yard", "Acre/Killa", "Murabba", "Hectare"]

const CONVERSION_FACTORS: { [key: string]: number } = {
  Marla: 225,
  Kanal: 4500,
  "Square Feet": 1,
  "Square Meter": 10.764,
  "Square Yard": 9,
  "Acre/Killa": 43560,
  Murabba: 202500,
  Hectare: 107639,
}

export function AreaConverter({ onNavigateToTrends }: AreaConverterProps) {
  const [inputValue, setInputValue] = useState("1")
  const [inputUnit, setInputUnit] = useState("Marla")
  const [outputUnit, setOutputUnit] = useState("Square Feet")
  const [showInputDropdown, setShowInputDropdown] = useState(false)
  const [showOutputDropdown, setShowOutputDropdown] = useState(false)

  const convertValue = () => {
    const numValue = Number.parseFloat(inputValue) || 0
    const inSquareFeet = numValue * CONVERSION_FACTORS[inputUnit]
    const result = inSquareFeet / CONVERSION_FACTORS[outputUnit]
    return result.toFixed(2)
  }

  const popularConversions = [
    { from: "Marla", to: "Sq. yd.", label: "Marla → Sq. yd." },
    { from: "Marla", to: "Square Meter", label: "Marla → Sq. m." },
    { from: "Kanal", to: "Marla", label: "Kanal → Marla" },
    { from: "Square Yard", to: "Square Feet", label: "Sq. Yard → Sq. Feet" },
    { from: "Murabba", to: "Kanal", label: "Murabba → Kanal" },
    { from: "Murabba", to: "Acre/Killa", label: "Murabba → Acre" },
    { from: "Square Meter", to: "Square Feet", label: "Square Meter → Square Feet" },
    { from: "Hectare", to: "Kanal", label: "Hectare → Kanal" },
    { from: "Square Feet", to: "Square Meter", label: "Square Feet → Square Meter" },
  ]

  const handlePopularConversion = (from: string, to: string) => {
    setInputUnit(from)
    setOutputUnit(to)
    setInputValue("1")
  }

  return (
    <div className="w-full">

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
      <header
        className="relative py-16 px-4 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(68, 30, 3, 0.85) 0%, rgba(94, 32, 3, 0.85) 50%, rgba(101, 50, 13, 0.85) 100%), url('/area-converter-real-estate-hero.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <button
            onClick={onNavigateToTrends}
            className="flex items-center gap-2 text-white font-semibold mb-6 hover:opacity-80 transition-opacity"
          >
          </button>

          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-4">Area Unit Converter</h1>
            <p className="text-lg text-white/90">
              Easy and convenient way to convert and compare various units of measurements of area sizes
            </p>
          </div>
        </div>
      </header>

      <section className="max-w-4xl mx-auto py-12 px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Quick Size Buttons */}
          <div className="mb-8">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Marla Size</p>
            <div className="flex gap-3 flex-wrap">
              {["225 /Sq. ft.", "250 /Sq. ft.", "272 /Sq. ft."].map((size) => (
                <button
                  key={size}
                  onClick={() => setInputValue(size.split(" ")[0])}
                  className="px-4 py-2 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Converter Inputs */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
            <div className="flex-1 w-full">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full px-4 py-3 border-2 border-border rounded-lg font-semibold text-2xl text-foreground focus:border-primary focus:outline-none"
              />
              <div className="relative mt-3">
                <button
                  onClick={() => setShowInputDropdown(!showInputDropdown)}
                  className="w-full text-left px-4 py-2 border border-border rounded-lg font-semibold text-primary hover:bg-primary/5 transition-colors"
                >
                  {inputUnit}
                </button>
                {showInputDropdown && (
                  <div className="absolute top-full left-0 w-full bg-white border border-border rounded-lg shadow-lg mt-1 z-10 max-h-64 overflow-y-auto">
                    {UNITS.map((unit) => (
                      <button
                        key={unit}
                        onClick={() => {
                          setInputUnit(unit)
                          setShowInputDropdown(false)
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-primary/10 text-foreground transition-colors border-b border-border last:border-b-0"
                      >
                        {unit}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="text-3xl font-bold text-muted-foreground">=</div>

            <div className="flex-1 w-full">
              <div className="w-full px-4 py-3 border-2 border-border rounded-lg font-semibold text-2xl text-foreground bg-muted">
                {convertValue()}
              </div>
              <div className="relative mt-3">
                <button
                  onClick={() => setShowOutputDropdown(!showOutputDropdown)}
                  className="w-full text-left px-4 py-2 border border-border rounded-lg font-semibold text-primary hover:bg-primary/5 transition-colors"
                >
                  {outputUnit}
                </button>
                {showOutputDropdown && (
                  <div className="absolute top-full left-0 w-full bg-white border border-border rounded-lg shadow-lg mt-1 z-10 max-h-64 overflow-y-auto">
                    {UNITS.map((unit) => (
                      <button
                        key={unit}
                        onClick={() => {
                          setOutputUnit(unit)
                          setShowOutputDropdown(false)
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-primary/10 text-foreground transition-colors border-b border-border last:border-b-0"
                      >
                        {unit}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Useful Conversions */}
          <div className="bg-muted rounded-lg p-6 mb-8">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-4">Useful Converter</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { from: "Marla", to: "Square Yard", label: "Marla → Sq. yd." },
                { from: "Square Meter", to: "Square Yard", label: "Sq. m. → Sq. yd." },
                { from: "Kanal", to: "Marla", label: "Kanal → Marla" },
                { from: "Square Feet", to: "Square Meter", label: "Sq. ft. → Sq. m." },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => handlePopularConversion(item.from, item.to)}
                  className="text-left px-3 py-2 text-primary font-semibold hover:bg-white rounded transition-colors"
                >
                  ⇄ {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto py-8 px-4">
        <h2 className="text-2xl font-bold text-foreground mb-6">Popular Conversions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularConversions.map((item) => (
            <button
              key={item.label}
              onClick={() => handlePopularConversion(item.from, item.to)}
              className="text-left text-primary font-semibold hover:text-primary/80 transition-colors"
            >
              ⇄ {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-12 px-4 mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">Area Unit Conversion in Pakistan</h2>
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="text-left p-4 font-semibold">Marla</th>
                  <th className="text-left p-4 font-semibold">Kanal</th>
                  <th className="text-left p-4 font-semibold">Square Feet (Sq. ft.)</th>
                  <th className="text-left p-4 font-semibold">Square Meter (Sq. m.)</th>
                  <th className="text-left p-4 font-semibold">Square Yard (Sq. yd. / Gazzi)</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20].map((marla) => (
                  <tr key={marla} className="border-b border-border hover:bg-muted/50">
                    <td className="p-4 font-semibold text-foreground">{marla} Marla</td>
                    <td className="p-4 text-primary font-semibold">{(marla * 0.05).toFixed(2)} Kanal</td>
                    <td className="p-4 text-foreground">{marla * 225} Sq. ft.</td>
                    <td className="p-4 text-foreground">{(marla * 20.9).toFixed(1)} Sq. m.</td>
                    <td className="p-4 text-foreground">{marla * 25} Sq. yd.</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
