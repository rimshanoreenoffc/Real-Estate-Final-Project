import { Facebook, Instagram, Youtube, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="bg-[#1e1b18] text-gray-400 text-sm pt-12 pb-6 border-t border-gray-800">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Column */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to ="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Jobs</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Help & Support</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Advertise On UrbanEstateHub</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Terms Of Use</Link></li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Connect</h3>
            <ul className="space-y-2">
              <li><Link to ="#" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">News</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Forum</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Expo</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Real Estate Agents</Link></li>
              <li><Link to ="#" className="hover:text-white transition-colors">Add Property</Link></li>
            </ul>
          </div>

          {/* Head Office Column */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Head Office</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                <span>Pearl One, 94-B/I, MM Alam Road,<br />Gulberg III, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-500 shrink-0" />
                <span>0800-ZAMEEN (92633)<br /><span className="text-xs">Monday To Sunday 9AM To 6PM</span></span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500 shrink-0" />
                <Link to ="#" className="hover:text-white transition-colors">Email Us</Link>
              </li>
            </ul>
          </div>

          {/* Roshan Digital & Social Column */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Roshan Digital Account</h3>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-green-900/30 rounded flex items-center justify-center border border-green-800">
                <span className="text-green-500 font-bold text-xs">RDA</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-xs">ROSHAN</span>
                <span className="text-white font-bold text-xs">DIGITAL</span>
                <span className="text-white font-bold text-xs">ACCOUNT</span>
              </div>
            </div>

            <h3 className="text-white font-bold text-base mb-4">Get Connected</h3>
            <div className="flex flex-wrap gap-3">
              <Link to ="#" className="w-8 h-8 bg-[#3b5998] rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link to ="#" className="w-8 h-8 bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-500 rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity">
                <Instagram className="w-4 h-4" />
              </Link>
              <Link to ="#" className="w-8 h-8 bg-[#ff0000] rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity">
                <Youtube className="w-4 h-4" />
              </Link>
              <Link to ="#" className="w-8 h-8 bg-black border border-gray-700 rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity">
                <Twitter className="w-4 h-4" />
              </Link>
              <Link to ="#" className="w-8 h-8 bg-[#0077b5] rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity">
                <Linkedin className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-600">
          <p>&copy; Copyright 2007 - 2025 UrbanEstateHub.com. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}
