import { MapPin } from 'lucide-react'
import { cn } from "@/lib/utils"

const agencies = [
  { name: "KG Properties", location: "Islamabad", image: "/Agencies Image/KG Properties.jpg" },
  { name: "J- One Real Estate And ...", location: "Islamabad", image: "/Agencies Image/J-One Real Estate.jpg" },
  { name: "Al Sahar Estate", location: "Islamabad", image: "/Agencies Image/Sehar-Estate.jpg" },
  { name: "Signature Resort Murree", location: "Islamabad", image: "/Agencies Image/Signature Resort.jpg" },
  { name: "DA Visioners Associates", location: "Islamabad", image: "/Agencies Image/DA Visinors.jpg" },
  { name: "Landlord Realtors & Pr...", location: "Islamabad", image: "/Agencies Image/Landlord.jpg" },
  { name: "Capital Land Real Estate", location: "Islamabad", image: "/Agencies Image/CapitalLand.jpg" },
  { name: "Al-Noor Estate & Build...", location: "Islamabad", image: "/Agencies Image/AL-Noor Estate.jpg" },
]

export function TitaniumAgencies() {
  return (
    <section className="py-8 bg-[#fcfaf8]">
      <div className="container mx-auto px-4 max-w-6xl relative group">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Titanium Agencies</h2>
        
        <div className={cn("grid grid-cols-1 gap-4", "md:grid-cols-2 lg:grid-cols-4")}>
          {agencies.map((agency, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-100 rounded-lg p-6 flex items-center gap-6 hover:shadow-md transition-shadow cursor-pointer h-[110px] w-full"
            >
              {/* Logo Image */}
              <div className="w-16 h-16 shrink-0 bg-gray-50 rounded border border-gray-100 flex items-center justify-center overflow-hidden">
                {agency.image ? (
                  <img 
                    src={agency.image} 
                    alt={agency.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[10px] font-bold text-gray-400 text-center leading-tight px-1">
                    {agency.image}
                  </span>
                )}
              </div>
              
              <div className="flex flex-col min-w-0">
                <h3 className="font-bold text-gray-800 text-sm truncate" title={agency.name}>
                  {agency.name}
                </h3>
                <div className="flex items-center text-gray-500 mt-1">
                  <MapPin className="w-3 h-3 mr-1 text-green-500" />
                  <span className="text-xs">{agency.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
