"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/landing-page/footer"
import { ChevronLeft } from "lucide-react"
import TrendGraph from "@/components/landing-page/TrendGraph";
import PercentageBar from "@/components/landing-page/PercentageBar";
import { Navbar } from "@/components/landing-page/navbar"
import { Link } from "react-router-dom"

/* =========================================================
   MAIN MERGED COMPONENT (Trends + Details Both Inside One File)
   ========================================================= */
export default function Trends() {
  const [selectedType, setSelectedType] = useState<"buy" | "rent">("buy")
  const [showDetail, setShowDetail] = useState(false)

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
      {showDetail ? (
        <DetailPage
          selectedType={selectedType}
          onBackClick={() => setShowDetail(false)}
        />
      ) : (
        <TrendsPage
          selectedType={selectedType}
          onTypeChange={(val) => setSelectedType(val)}
          onViewClick={() => setShowDetail(true)}
        />
      )}
    </div>
  )
}

/* =========================================================
   TRENDS PAGE
========================================================= */
export function TrendsPage({
  onViewClick,
  selectedType,
  onTypeChange,
}: {
  onViewClick: () => void
  selectedType: "buy" | "rent"
  onTypeChange: (type: "buy" | "rent") => void
}) {
  return (
    <div className="w-full">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-50 to-orange-25 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">UrbanEstateHub Search Trends</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Explore the latest real estate search trends and gain valuable market insights in Pakistan
          </p>

          {/* Buy/Rent Buttons */}
          <div className="flex gap-4 justify-center mb-8">
            <Button
              onClick={() => onTypeChange("buy")}
              className={`px-8 py-2 rounded-full font-semibold transition-colors ${
                selectedType === "buy"
                  ? "bg-primary text-primary-foreground"
                  : "bg-white text-primary border-2 border-primary hover:bg-primary/10"
              }`}
            >
              Buy
            </Button>
            <Button
              onClick={() => onTypeChange("rent")}
              className={`px-8 py-2 rounded-full font-semibold transition-colors ${
                selectedType === "rent"
                  ? "bg-primary text-primary-foreground"
                  : "bg-white text-primary border-2 border-primary hover:bg-primary/10"
              }`}
            >
              Rent
            </Button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1">
              <label className="text-sm font-semibold">City</label>
              <p className="text-primary font-semibold">Lahore</p>
            </div>
            <div className="flex-1">
              <label className="text-sm font-semibold">Location</label>
              <p className="text-muted-foreground">Select Location</p>
            </div>
            <div className="flex-1">
              <label className="text-sm font-semibold">Property Type</label>
              <p className="text-foreground">All</p>
            </div>

            <Button
              onClick={onViewClick}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:bg-primary/90"
            >
              View
            </Button>
          </div>
        </div>
      </header>

      {/* Trending Cards */}
      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold mb-8">Top Trending Locations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <TrendingCard rank="1" location="DHA Defence" percentage="3.95%" trend="up" />
          <TrendingCard rank="2" location="DHA Defence" percentage="3.95%" trend="down" />
          <TrendingCard rank="3" location="DHA Defence" percentage="2.65%" trend="down" />
          <TrendingCard rank="4" location="DHA Defence" percentage="2.65%" trend="down" />
        </div>
      </section>

      {/* Tables */}
      <SectionTable title="Most Searched Locations for Houses" type="houses" />
      <SectionTable title="Most Searched Locations for Flats" type="flats" />
      <SectionTable title="Most Searched Locations for Commercial Plots" type="commercial" />

      <Footer />
    </div>
  )
}

/* =========================================================
   DETAIL PAGE
========================================================= */
export function DetailPage({
  onBackClick,
  selectedType,
}: {
  onBackClick: () => void
  selectedType: "buy" | "rent"
}) {
  return (
    <div className="w-full">
      <header className="bg-gradient-to-r from-orange-50 to-orange-25 py-8 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Back Button */}
          <button
            onClick={onBackClick}
            className="flex items-center gap-2 text-primary font-semibold mb-6 hover:opacity-80"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Trends
          </button>

          {/* Filters */}
          <div className="bg-white rounded-lg p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1">
              <label className="text-sm font-semibold">City</label>
              <p className="text-foreground">Lahore</p>
            </div>
            <div className="flex-1">
              <label className="text-sm font-semibold">Purpose</label>
              <p className="text-primary font-semibold capitalize">{selectedType}</p>
            </div>
            <div className="flex-1">
              <label className="text-sm font-semibold">Item</label>
              <p className="text-foreground">Rent</p>
            </div>
            <Button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg">
              View
            </Button>
          </div>
        </div>
      </header>

      {/* Property Stats */}
      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold mb-8">Most Searched Property Types in Lahore</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <PropertyCard icon="🏠" type="Houses" percentage="66.07%" color="bg-green-100" />
          <PropertyCard icon="📍" type="Plots" percentage="29.48%" color="bg-green-100" />
          <PropertyCard icon="🏢" type="Flats" percentage="4.44%" color="bg-green-100" />
          <PropertyCard icon="🏭" type="Commercial Property" percentage="0.00%" color="bg-green-100" />
        </div>
      </section>

      {/* Trends Table */}
      <section className="max-w-6xl mx-auto py-12 px-4 mb-12">
        <h2 className="text-2xl font-bold mb-8">Properties Search Trends In Top Societies Of Lahore</h2>
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <PropertyTrendsTable />
        </div>
      </section>

      <Footer />
    </div>
  )
}

/* =========================================================
   SMALL COMPONENTS
========================================================= */

function TrendingCard({ rank, location, percentage }: any) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-border">
      <span className="text-2xl font-bold text-primary">{rank}</span>
      <h3 className="text-lg font-semibold mt-2">{location}</h3>
      <p className="text-3xl font-bold mt-2">{percentage}</p>
    </div>
  )
}

function SectionTable({ title, type }: any) {
  return (
    <section className="max-w-6xl mx-auto py-12 px-4">
      <h2 className="text-2xl font-bold mb-8">{title}</h2>
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <SearchTable type={type} />
      </div>
    </section>
  )
}

function SearchTable({ type }: { type: "houses" | "flats" | "commercial" }) {
  const data = {
    houses: [
      { rank: "1", location: "DHA Defence", percentage: "3.58%", trend: "up" },
      { rank: "2", location: "DHA Defence", percentage: "3.58%", trend: "down" },
      { rank: "3", location: "DHA Defence", percentage: "3.14%", trend: "down" },
      { rank: "4", location: "DHA Defence", percentage: "3.14%", trend: "down" },
      { rank: "5", location: "Gulshan-e-Iqbal Town", percentage: "2.12%", trend: "down" },
    ],
    flats: [
      { rank: "1", location: "Gulshan-e-Iqbal Town", percentage: "4.71%", trend: "up" },
      { rank: "2", location: "Gulshan-e-Iqbal Town", percentage: "4.71%", trend: "down" },
      { rank: "3", location: "DHA Defence", percentage: "4.45%", trend: "down" },
      { rank: "4", location: "DHA Defence", percentage: "4.45%", trend: "down" },
      { rank: "5", location: "Gulistan-e-Jauhar", percentage: "4.29%", trend: "neutral" },
    ],
    commercial: [
      { rank: "1", location: "DHA Defence", percentage: "4.89%", trend: "up" },
      { rank: "2", location: "DHA Defence", percentage: "4.89%", trend: "down" },
      { rank: "3", location: "DHA Defence", percentage: "3.02%", trend: "down" },
      { rank: "4", location: "DHA Defence", percentage: "3.02%", trend: "down" },
      { rank: "5", location: "Scheme 33", percentage: "2.45%", trend: "neutral" },
    ],
  };

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b bg-muted">
          <th className="text-left p-4">Rank</th>
          <th className="text-left p-4">Location</th>
          <th className="text-left p-4">Trend</th>
          <th className="text-left p-4">Search Percentage (%)</th>
        </tr>
      </thead>
      <tbody>
        {data[type].map((item: any, i: number) => (
          <tr key={i} className="border-b hover:bg-muted/40">
            <td className="p-4 font-bold text-primary">{item.rank}</td>
            <td className="p-4 font-semibold">{item.location}</td>

            {/* Trend Graph */}
            <td className="p-4">
              <TrendGraph trend={item.trend} />
            </td>

            {/* Percentage + Line */}
            <td className="p-4 font-semibold flex items-center gap-4">
              {item.percentage}
              <PercentageBar percent={parseFloat(item.percentage)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


function PropertyCard({ icon, type, percentage, color }: any) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-border">
      <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{type}</h3>
      <p className="text-3xl font-bold text-primary">{percentage}</p>
    </div>
  )
}

function PropertyTrendsTable() {
  const data = [
    { rank: "1", location: "DHA Defence", percentage: "13.09%", trend: "down" },
    { rank: "2", location: "DHA Defence", percentage: "13.09%", trend: "down" },
    { rank: "3", location: "Raiwind Road", percentage: "3.48%", trend: "neutral" },
    { rank: "4", location: "Raiwind Road", percentage: "3.48%", trend: "neutral" },
    { rank: "5", location: "Bahria Town", percentage: "2.95%", trend: "neutral" },
  ]

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b bg-muted">
          <th className="text-left p-4">Rank</th>
          <th className="text-left p-4">Location</th>
          <th className="text-left p-4">Trend</th>
          <th className="text-left p-4">Search Percentage (%)</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, i) => (
          <tr key={i} className="border-b hover:bg-muted/40">
            <td className="p-4 font-bold text-primary">{item.rank}</td>
            <td className="p-4 font-semibold">{item.location}</td>
            <td className="p-4"><div className="h-8 w-12 bg-red-100 rounded" /></td>
            <td className="p-4 font-semibold flex items-center gap-2">
              {item.percentage}
              <span className="text-primary">▼</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
