"use client"

import { useState } from "react"
import { Search, ChevronUp, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

export function NewProjectsSearch() {
  const [isExpanded, setIsExpanded] = useState(true)
  const [marketedByMe, setMarketedByMe] = useState(false)

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-lg shadow-lg p-6 -mt-24 relative z-20">
      {/* Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-gray-500 uppercase">City</label>
          <Select defaultValue="all">
            <SelectTrigger className="text-green-600 font-medium border-0 border-b border-gray-200 rounded-none px-0 focus:ring-0 h-8">
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              <SelectItem value="lahore">Lahore</SelectItem>
              <SelectItem value="karachi">Karachi</SelectItem>
              <SelectItem value="islamabad">Islamabad</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-gray-500 uppercase">Property Type</label>
          <Select defaultValue="all">
            <SelectTrigger className="text-green-600 font-medium border-0 border-b border-gray-200 rounded-none px-0 focus:ring-0 h-8">
              <SelectValue placeholder="Select Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="residential">Residential</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <label className="text-xs font-bold text-gray-500 uppercase">Budget Range</label>
          <div className="text-gray-400 text-sm border-b border-gray-200 pb-1 h-8 flex items-center">0 - Any</div>
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <label className="text-xs font-bold text-gray-500 uppercase">Area Range</label>
          <div className="text-gray-400 text-sm border-b border-gray-200 pb-1 h-8 flex items-center">0 - Any</div>
        </div>

        <div className="md:col-span-2">
          <Button className="w-full bg-[#5D4037] hover:bg-[#4E342E] text-white font-bold uppercase">
            <Search className="w-4 h-4 mr-2" /> Search
          </Button>
        </div>
      </div>

      {/* Toggle Button */}
      <div className="flex justify-end mt-2">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-[10px] font-bold text-[#5D4037] uppercase flex items-center hover:underline"
        >
          {isExpanded ? "See Less" : "See More"}
          {isExpanded ? <ChevronUp className="w-3 h-3 ml-1" /> : <ChevronDown className="w-3 h-3 ml-1" />}
        </button>
      </div>

      {/* Expanded Row */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4 pt-4 border-t border-gray-100">
          <div className="md:col-span-4 space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Project Title</label>
            <Input
              placeholder="Select Projects"
              className="border-0 border-b border-gray-200 rounded-none px-0 focus-visible:ring-0 h-8 placeholder:text-gray-400"
            />
          </div>

          <div className="md:col-span-4 space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Developer Title</label>
            <Input
              placeholder="Select Developers"
              className="border-0 border-b border-gray-200 rounded-none px-0 focus-visible:ring-0 h-8 placeholder:text-gray-400"
            />
          </div>

          <div className="md:col-span-4 flex items-center justify-end h-full pt-4">
            <div className="bg-gray-100 rounded-full px-4 py-2 flex items-center gap-3">
              <div className="flex flex-col items-end leading-tight">
                <span className="text-[10px] text-gray-500 uppercase font-bold">Marketed By</span>
                <span className="text-xs font-bold text-[#5D4037]">UrbanEstateHub.com</span>
              </div>
              <Switch
                checked={marketedByMe}
                onCheckedChange={setMarketedByMe}
                className="data-[state=checked]:bg-[#5D4037]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
