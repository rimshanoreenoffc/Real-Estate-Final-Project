"use client";

import { Search, Home, Settings, User, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NewProjectsSearch } from "@/components/landing-page/new-projects-search";
import { ProjectCategories } from "@/components/landing-page/project-categories";
import { Link } from "react-router-dom";
import { Footer } from "@/components/landing-page/footer";

export default function NewProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-sm bg-[#fcfaf8]">
      {/* Top Bar */}
      <div className="bg-[#5D4037] text-white py-1.5 px-4 text-[11px] font-bold hidden lg:flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-gray-200 flex items-center gap-1">
            <Home className="h-4 w-4" />
            <span className="text-base font-medium">Home</span>
          </Link>
          <Link to="#" className="hover:text-gray-200 uppercase tracking-wide">
            Plot Finder
          </Link>
          <Link to="#" className="hover:text-gray-200 uppercase tracking-wide">
            Area Guides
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
          <Link to="/login">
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
      <section className="relative h-[400px] w-full bg-gray-900 flex flex-col items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/luxury-modern-house-exterior-dusk (1).jpg"
            alt="New Projects Background"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative z-10 w-full max-w-[800px] px-4 flex flex-col items-center text-center mb-16">
          <h1 className="text-white text-3xl font-bold mb-2 drop-shadow-md">
            Find New Projects in Pakistan
          </h1>
          <p className="text-white text-lg drop-shadow-md">
            Find exciting new real estate projects and investment opportunities
          </p>
        </div>
      </section>

      {/* Search Section */}
      <div className="container mx-auto px-4">
        <NewProjectsSearch />
      </div>

      {/* Categories Section */}
      <ProjectCategories />

      {/* Footer */}
      <Footer />
    </div>
  );
}
