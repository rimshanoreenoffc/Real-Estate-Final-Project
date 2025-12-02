"use client"

import { useState } from "react"
import { Search, Home, Settings, User, Plus, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Link } from "react-router-dom"
// import { cn } from "@/lib/utils"

interface NavbarProps {
  isLoggedIn: boolean
  onLogin: () => void
  onLogout: () => void
  onOpenAreaModal: () => void
  onOpenCurrencyModal: () => void
}

export const Navbar = ({ isLoggedIn, onLogin, onLogout, onOpenAreaModal, onOpenCurrencyModal }: NavbarProps) => {
  const [searchText, setSearchText] = useState("")

  return (
    <div className="bg-primary text-white py-1.5 px-4 text-[11px] font-bold hidden lg:flex justify-between items-center">
      {/* LEFT NAV LINKS */}
      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-gray-200 flex items-center gap-1">
          <Home className="h-4 w-4" />
          <span className="text-base font-medium">Home</span>
        </Link>
        <Link to="#" className="hover:text-gray-200 uppercase tracking-wide">
          Plot Finder
        </Link>
        <Link to="/area-guides" className="hover:text-primary uppercase tracking-wide cursor-pointer">
          Area Guides
        </Link>
      </div>

      {/* RIGHT ACTIONS */}
      <div className="flex items-center gap-3">
        {/* Property ID Search */}
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Property ID"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="bg-transparent border border-white/50 rounded-l px-2 py-0.5 text-white placeholder:text-white/70 w-24 focus:outline-none focus:border-white text-[10px] h-7"
          />
          <button className="bg-transparent border border-l-0 border-white/50 rounded-r px-1.5 h-7 hover:bg-white/10">
            <Search className="h-3 w-3 text-white" />
          </button>
        </div>

        {/* User / Login / Logout */}
        {isLoggedIn ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="h-7 w-7 cursor-pointer border border-white/50">
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback className="bg-primary text-white text-xs">U</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="cursor-pointer" onClick={onLogout}>
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Link to="/login" onClick={onLogin}>
            <Button
              size="sm"
              className="h-7 bg-white text-primary hover:bg-gray-100 font-bold text-[11px] px-3 rounded flex items-center"
            >
              <Plus className="h-3 w-3 mr-1" /> Add Property
            </Button>
          </Link>
        )}

        {/* Settings Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Settings className="h-4 w-4 cursor-pointer hover:text-gray-200" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={onOpenAreaModal} className="cursor-pointer">
              Change Area Unit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onOpenCurrencyModal} className="cursor-pointer">
              Change Currency
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User icon if not logged in */}
        {!isLoggedIn && (
          <Link to="/login" onClick={onLogin}>
            <User className="h-4 w-4 cursor-pointer hover:text-gray-200" />
          </Link>
        )}
      </div>
    </div>
  )
}
