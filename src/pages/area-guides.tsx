"use client"

import { useState } from "react"
import { Navbar } from "@/components/landing-page/navbar"
import { Footer } from "@/components/landing-page/footer"
import { ChangeAreaModal, ChangeCurrencyModal } from "@/components/landing-page/modals"
import { AreaGuidesSearch } from "@/components/landing-page/area-guides-search"
import { SocietiesCarousel } from "@/components/landing-page/societies-carousel"
import { FindPerfectPlace } from "@/components/landing-page/find-perfect-place"
import { MostViewedSocieties } from "@/components/landing-page/most-viewed-societies"

export default function AreaGuidesPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isAreaModalOpen, setIsAreaModalOpen] = useState(false)
  const [isCurrencyModalOpen, setIsCurrencyModalOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col font-sans text-sm bg-[#fcfaf8]">
      <Navbar
        isLoggedIn={isLoggedIn}
        onLogin={() => setIsLoggedIn(true)}
        onLogout={() => setIsLoggedIn(false)}
        onOpenAreaModal={() => setIsAreaModalOpen(true)}
        onOpenCurrencyModal={() => setIsCurrencyModalOpen(true)}
      />

      <ChangeAreaModal open={isAreaModalOpen} onOpenChange={setIsAreaModalOpen} />
      <ChangeCurrencyModal open={isCurrencyModalOpen} onOpenChange={setIsCurrencyModalOpen} />

      <AreaGuidesSearch />

      <SocietiesCarousel />

      <FindPerfectPlace />

      <MostViewedSocieties />

      <Footer />
    </div>
  )
}
