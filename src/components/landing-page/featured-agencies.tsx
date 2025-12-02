import { MapPin } from "lucide-react"

const agencies = [
  {
    name: "Bin Aalim Travels & Estate",
    location: "Lahore",
    image: "/Featured-Agencies/Bin-Alim.jpg",
    sales: 45,
    rent: 6,
  },
  {
    name: "SJ Marketing",
    location: "Lahore",
    image: "/Featured-Agencies/SJ Marketing.jpg",
    sales: 28,
    rent: 5,
  },
  {
    name: "MBM Marketing",
    location: "Lahore",
    image: "/Featured-Agencies/MBM Marketing.jpg",
    sales: 17,
    rent: 0,
  },
  {
    name: "AL Qura Estate & Builders",
    location: "Lahore",
    image: "/Featured-Agencies/AL Qura Estate.jpg",
    sales: 64,
    rent: 7,
  },
  {
    name: "Subhan Marketing Real Estate",
    location: "Lahore",
    image: "/Featured-Agencies/Subhan Marketing.jpg",
    sales: 15,
    rent: 9,
  },
  {
    name: "Deal Hub Estate",
    location: "Lahore",
    image: "/Featured-Agencies/Deal Hub.jpg",
    sales: 67,
    rent: 1,
  },
]

export function FeaturedAgencies() {
  return (
    <section className="py-8 bg-[#fcfaf8]">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Featured Agencies</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agencies.map((agency, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-lg p-3 flex items-center gap-3 hover:shadow-md transition-all duration-300 cursor-pointer hover:-translate-y-1"
            >
              {/* Image instead of Logo */}
              <div className="w-14 h-14 shrink-0 bg-white rounded border border-gray-100 flex items-center justify-center overflow-hidden shadow-sm">
                {agency.image ? (
                  <img
                    src={agency.image}
                    alt={agency.name}
                    className="w-full h-full object-cover rounded"
                  />
                ) : (
                  <span className="text-[10px] font-bold text-gray-600 text-center leading-tight px-1">
                    {agency.name.split(" ").map(word => word[0]).join("")}
                  </span>
                )}
              </div>

              <div className="flex flex-col min-w-0">
                <h3
                  className="font-bold text-gray-800 text-sm truncate"
                  title={agency.name}
                >
                  {agency.name}
                </h3>
                <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-1">
                  <span>{agency.sales} for Sale</span>
                  <span className="w-px h-3 bg-gray-300"></span>
                  <span>{agency.rent} for Rent</span>
                </div>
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
