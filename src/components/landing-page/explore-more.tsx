"use client";

import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

const exploreItems = [
  {
    title: "New Projects",
    description: "The best investment opportunities",
    image: "/Explore More/NewProjects.svg",
    bg: "bg-yellow-50",
    link: "/new-projects",
  },
  {
    title: "Construction Cost Calculator",
    description: "Get construction cost estimate",
    image: "/Explore More/Constr-Cal.svg",
    bg: "bg-blue-50",
    link: "/construction-cost-calculator"
  },
  {
    title: "Home Loan Calculator",
    description: "Find affordable loan packages",
    image: "/Explore More/HomeLoan.svg",
    bg: "bg-green-50",
  },
  {
    title: "Area Guides",
    description: "Explore housing societies in Pakistan",
    image: "/Explore More/AreaGuides.svg",
    bg: "bg-red-50",
    link: "/area-guides",
  },
  {
    title: "Plot Finder",
    description: "Find plots in any housing society",
    image: "/Explore More/PlotFinder.svg",
    bg: "bg-green-50",
  },
  {
    title: "Property Index",
    description: "Track changes in real estate prices",
    image: "/Explore More/PropertyIndex.svg",
    bg: "bg-indigo-50",
    link: "/property-index"
  },
  {
    title: "Area Unit Converter",
    description: "Convert any area unit instantly",
    image: "/Explore More/Area-Unit-Convertor.svg",
    bg: "bg-teal-50",
    link: "/area-converter", // <- isko link de diya
  },
  {
    title: "Property Trends",
    description: "Find popular areas to buy property",
    image: "/Explore More/PropertyTrends.svg",
    bg: "bg-purple-50",
    link: "/trends",
  },
];

export function ExploreMore() {
  const navigate = useNavigate();

  function handleClick(item: any) {
    if (item.link) {
      navigate(item.link); // SPA navigation
    }
  }

  return (
    <section className="py-8 bg-[#fcfaf8]">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">
          Explore more on UrbanEstateHub
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {exploreItems.map((item, index) => (
            <div
              key={index}
              onClick={() => handleClick(item)}
              className="flex items-center gap-4 group cursor-pointer hover:-translate-y-1 transition-transform duration-300 p-6 rounded-lg bg-white shadow-sm hover:shadow-md"
            >
              {/* IMAGE BOX */}
              <div
                className={cn(
                  "w-16 h-16 rounded-lg flex items-center justify-center overflow-hidden transition-transform group-hover:scale-110",
                  item.bg
                )}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-10 h-10 object-contain"
                />
              </div>

              {/* TEXT */}
              <div className="flex flex-col">
                <h3 className="font-bold text-gray-800 text-sm leading-tight mb-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 leading-tight">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
