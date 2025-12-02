"use client"

import { useState } from "react"
import { Search, Home, Settings, User, Plus, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroSearch } from "@/components/landing-page/hero-search"
import { ChangeAreaModal, ChangeCurrencyModal } from "@/components/landing-page/modals"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BrowseProperties } from "@/components/landing-page/browse-properties"
import { ExploreMore } from "@/components/landing-page/explore-more"
import { TitaniumAgencies } from "@/components/landing-page/titanium-agencies"
import { FeaturedProjects } from "@/components/landing-page/featured-projects"
import { AgentsView } from "@/components/landing-page/agents-view"
import { Footer } from "@/components/landing-page/footer"
import { cn } from "@/lib/utils"
import { Link, NavLink } from "react-router-dom"

type TabType = "BUY" | "HOMES" | "PLOTS" | "COMMERCIAL" | "RENT" | "AGENTS" | "PROJECTS"

export default function UrbanEstateHub() {
  const [selectedCity, setSelectedCity] = useState("Islamabad")
  const [activeTab, setActiveTab] = useState<TabType>("BUY")
  const [isAreaModalOpen, setIsAreaModalOpen] = useState(false)
  const [isCurrencyModalOpen, setIsCurrencyModalOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false) // Mock auth state

  const handleLogin = () => setIsLoggedIn(true)
  const handleLogout = () => setIsLoggedIn(false)

  const getHeroText = () => {
    switch (activeTab) {
      case "PLOTS":
        return "Search plots for sale in Pakistan"
      case "COMMERCIAL":
        return "Search commercial properties for sale in Pakistan"
      case "RENT":
        return "Search properties for rent in Pakistan"
      case "PROJECTS":
        return "Search new projects in Pakistan"
      default:
        return "Search properties for sale in Pakistan"
    }
  }

  // If Agents tab is active, show Agents view
  if (activeTab === "AGENTS") {
    return (
      <div className="min-h-screen flex flex-col font-sans text-sm bg-[#fcfaf8]">
        <Header
          isLoggedIn={isLoggedIn}
          handleLogin={handleLogin}
          handleLogout={handleLogout}
          setIsAreaModalOpen={setIsAreaModalOpen}
          setIsCurrencyModalOpen={setIsCurrencyModalOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <AgentsView />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-sm bg-[#fcfaf8]">
      <Header
        isLoggedIn={isLoggedIn}
        handleLogin={handleLogin}
        handleLogout={handleLogout}
        setIsAreaModalOpen={setIsAreaModalOpen}
        setIsCurrencyModalOpen={setIsCurrencyModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Hero Section */}
      <section className="relative h-[550px] w-full bg-gray-900 flex flex-col items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/luxury-modern-house-exterior-dusk.jpg"
            alt="Real Estate Background"
            className="object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 w-full max-w-[800px] px-4 flex flex-col items-center">
          <h1 className="text-white text-3xl font-normal text-center mb-4 drop-shadow-md">{getHeroText()}</h1>

          {/* --- Buy / Rent / Projects Buttons --- */}
          <div className="flex gap-2 mb-4 w-full max-w-[350px] self-center">
            <button
              onClick={() => setActiveTab("BUY")}
              className={cn(
                "flex-1 font-bold py-2.5 text-xs uppercase rounded-t-sm transition-colors",
                ["BUY", "HOMES", "PLOTS", "COMMERCIAL"].includes(activeTab)
                  ? "bg-white text-gray-800"
                  : "bg-black/40 text-white border border-white/30 hover:bg-black/60"
              )}
            >
              Buy
            </button>
            <button
              onClick={() => setActiveTab("RENT")}
              className={cn(
                "flex-1 font-bold py-2.5 text-xs uppercase rounded-t-sm transition-colors",
                activeTab === "RENT"
                  ? "bg-white text-gray-800"
                  : "bg-black/40 text-white border border-white/30 hover:bg-black/60"
              )}
            >
              Rent
            </button>
            <button
              onClick={() => setActiveTab("PROJECTS")}
              className={cn(
                "flex-1 font-bold py-2.5 text-xs uppercase rounded-t-sm transition-colors",
                activeTab === "PROJECTS"
                  ? "bg-white text-gray-800"
                  : "bg-black/40 text-white border border-white/30 hover:bg-black/60"
              )}
            >
              Projects
            </button>
          </div>

          {/* Hero Search */}
          <HeroSearch
            activeTab={activeTab}
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
            onOpenAreaModal={() => setIsAreaModalOpen(true)}
            onOpenCurrencyModal={() => setIsCurrencyModalOpen(true)}
          />
        </div>
      </section>

      <ChangeAreaModal open={isAreaModalOpen} onOpenChange={setIsAreaModalOpen} />
      <ChangeCurrencyModal open={isCurrencyModalOpen} onOpenChange={setIsCurrencyModalOpen} />

      <BrowseProperties />
      <ExploreMore />
      <TitaniumAgencies />
      <FeaturedProjects />
      <Footer />
    </div>
  )
}

// ---------- Header Component ----------
interface HeaderProps {
  isLoggedIn: boolean
  handleLogin: () => void
  handleLogout: () => void
  setIsAreaModalOpen: (open: boolean) => void
  setIsCurrencyModalOpen: (open: boolean) => void
  activeTab: TabType
  setActiveTab: (tab: TabType) => void
}

const Header = ({
  isLoggedIn,
  handleLogin,
  handleLogout,
  setIsAreaModalOpen,
  setIsCurrencyModalOpen,
  activeTab,
  setActiveTab,
}: HeaderProps) => {
  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-white py-1.5 px-4 text-[11px] font-bold hidden lg:flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-gray-200 flex items-center gap-1">
          <Home className="h-4 w-4" />
          <span className="text-base font-medium">Home</span>
          </Link>
          <Link to="#" className="hover:text-gray-200 uppercase tracking-wide">
            Plot Finder
          </Link>
          <NavLink
            to="/area-guides"
            className={({ isActive }) =>
              isActive
                ? "text-primary font-bold uppercase tracking-wide"
                : "hover:text-gray-200 uppercase tracking-wide"
            }
          >
            Area Guides
          </NavLink>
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

          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-7 w-7 cursor-pointer border border-white/50">
                  <AvatarImage src="/placeholder-user.jpg" />
                  <AvatarFallback className="bg-primary text-white text-xs">U</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/login" onClick={handleLogin}>
              <Button
                size="sm"
                className="h-7 bg-white text-primary hover:bg-gray-100 font-bold text-[11px] px-3 rounded flex items-center"
              >
                <Plus className="h-3 w-3 mr-1" /> Add Property
              </Button>
            </Link>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Settings className="h-4 w-4 cursor-pointer hover:text-gray-200" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => setIsAreaModalOpen(true)} className="cursor-pointer">
                Change Area Unit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsCurrencyModalOpen(true)} className="cursor-pointer">
                Change Currency
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {!isLoggedIn && (
            <Link to="/login" onClick={handleLogin}>
              <User className="h-4 w-4 cursor-pointer hover:text-gray-200" />
            </Link>
          )}
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-[60px] flex items-center">
          <Link to="/" onClick={() => setActiveTab("BUY")} className="flex items-center gap-2 mr-8">
            <div className="bg-primary text-white w-8 h-8 flex items-center justify-center rounded-sm font-bold text-xl">
              U
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-bold text-primary tracking-tighter">UrbanEstateHub</span>
              <span className="text-[8px] text-gray-500 tracking-widest uppercase">Har Pata, Humain Pata Hai</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-[11px] font-bold text-gray-500 uppercase tracking-wide h-full">
            {/* Buy Dropdown */}
            <div
              className={cn(
                "flex items-center h-full border-b-2",
                ["BUY", "HOMES", "PLOTS", "COMMERCIAL"].includes(activeTab)
                  ? "border-primary text-primary"
                  : "border-transparent"
              )}
            >
              <span className="cursor-pointer mr-4" onClick={() => setActiveTab("BUY")}>
                Buy
              </span>
              <div className="flex items-center gap-4 text-gray-500 font-normal">
                <span
                  onClick={() => setActiveTab("HOMES")}
                  className={cn("cursor-pointer hover:text-primary", activeTab === "HOMES" && "text-primary font-bold")}
                >
                  Homes
                </span>
                <span
                  onClick={() => setActiveTab("PLOTS")}
                  className={cn("cursor-pointer hover:text-primary", activeTab === "PLOTS" && "text-primary font-bold")}
                >
                  Plots
                </span>
                <span
                  onClick={() => setActiveTab("COMMERCIAL")}
                  className={cn("cursor-pointer hover:text-primary", activeTab === "COMMERCIAL" && "text-primary font-bold")}
                >
                  Commercial
                </span>
              </div>
            </div>

            <div className="h-4 w-px bg-gray-300 mx-1"></div>
            <span
              onClick={() => setActiveTab("RENT")}
              className={cn("cursor-pointer h-full flex items-center border-b-2 hover:text-primary", activeTab === "RENT" ? "border-primary text-primary" : "border-transparent")}
            >
              Rent
            </span>


            <div className="h-4 w-px bg-gray-300 mx-1"></div>
            <span
              onClick={() => setActiveTab("AGENTS")}
              className={cn("cursor-pointer h-full flex items-center border-b-2 hover:text-primary", activeTab === "AGENTS" ? "border-primary text-primary" : "border-transparent")}
            >
              Agents
            </span>

            <div className="h-4 w-px bg-gray-300 mx-1"></div>
            <NavLink
              to="/new-projects"
              className={({ isActive }) =>
                isActive ? "text-primary font-bold cursor-pointer" : "hover:text-gray-500 cursor-pointer"
              }
            >
              New Projects
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  )
}
