"use client"

import { MapPin } from "lucide-react"

const cities = [
  {
    name: "Lahore",
    image: "/Area-Guides/lahore-cityscape.jpg",
  },
  {
    name: "Karachi",
    image: "/Area-Guides/karachi-cityscape.jpg",
  },
  {
    name: "Islamabad",
    image: "/Area-Guides/islamabad-cityscape.jpg",
  },
  {
    name: "Rawalpindi",
    image: "/Area-Guides/rawalpindi-cityscape.jpg",
  },
  {
    name: "Faisalabad",
    image: "/Area-Guides/faisalabad-cityscape.jpg",
  },
  {
    name: "Multan",
    image: "/Area-Guides/multan-cityscape.jpg",
  },
]

export function FindPerfectPlace() {
  return (
    <section className="py-12 bg-[#fcfaf8]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Find the Perfect Place to live in!</h2>
          <p className="text-gray-600">
            Stop wondering how your life will be like in a housing society & make informed decisions with Zameen Area
            Guides
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {cities.map((city, index) => (
            <div
              key={index}
              className="relative h-[200px] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <img
                src={city.image || "/placeholder.svg"}
                alt={city.name}
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-4 h-4" />
                  <h3 className="font-bold text-lg">{city.name}</h3>
                </div>
                {/* <p className="text-sm text-gray-200">{city.properties}</p> */}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Take a look inside society maps</h3>
            <p className="text-sm text-gray-600">
              Conveniently browse through detailed maps of all the societies established across the country, featuring
              master plans, road networks, and plots.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Best of Local Amenities</h3>
            <p className="text-sm text-gray-600">
              Surf through the 'hot spots' that the locals love to flock to. Discover top places including schools,
              hospitals, parks, grocery stores, and much more.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Houses & Plot Prices</h3>
            <p className="text-sm text-gray-600">
              Find thousands of listings of low price houses and plots for sale in your desired society. Check out
              affordable houses for rent and commercial properties for sale.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
