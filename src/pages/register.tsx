"use client"

import { Facebook, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Link } from "react-router-dom"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row min-h-[600px]">
        {/* Left Side - Illustration */}
        <div className="w-full md:w-1/2 bg-gray-50 p-8 flex flex-col items-center justify-center text-center border-r border-gray-100 relative">
          <Link to ="/" className="absolute top-4 left-4 text-gray-400 hover:text-[#5D4037]">
            <ArrowLeft className="w-6 h-6" />
          </Link>

          <div className="relative w-full h-64 mb-8">
            <img src="/regsiter.svg" alt="City Skyline" className="object-contain" />
          </div>

          <h3 className="font-bold text-gray-800 text-xl mb-2">Browse a Wide Range of Properties</h3>
          <p className="text-gray-500 text-sm max-w-xs">
            Explore thousands of property listings and save your favorites across devices
          </p>


        </div>

        {/* Right Side - Sign Up Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Sign Up</h2>

          <form className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Enter your name" className="h-10" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" placeholder="abc@example.com" className="h-10" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Create a strong password" className="h-10" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="mobile">Mobile Number</Label>
              <div className="flex">
                <div className="flex items-center justify-center border border-r-0 border-gray-200 rounded-l-md px-3 bg-gray-50">
                  <span className="text-sm font-medium">🇵🇰 +92</span>
                </div>
                <Input id="mobile" className="rounded-l-none h-10" />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="agent" className="data-[state=checked]:bg-[#5D4037] border-gray-300" />
                <label htmlFor="agent" className="text-sm text-gray-600">
                  I am an Agent!
                </label>
              </div>
              <div className="flex items-start space-x-2">
                <Checkbox id="marketing" className="data-[state=checked]:bg-[#5D4037] border-gray-300 mt-0.5" />
                <label htmlFor="marketing" className="text-xs text-gray-500 leading-tight">
                  Yes, I'd like to receive marketing communication from UrbanEstateHub.com
                </label>
              </div>
            </div>

            <Button className="w-full bg-[#5D4037] hover:bg-[#4E342E] text-white font-bold h-10 mt-2">Register</Button>
          </form>

          <div className="flex gap-4 mt-6">
            <Button
              variant="outline"
              className="flex-1 border-gray-300 text-gray-600 hover:bg-gray-50 h-9 text-xs bg-transparent"
            >
              <Facebook className="w-3 h-3 mr-2 text-blue-600" /> Facebook
            </Button>
            <Button
              variant="outline"
              className="flex-1 border-gray-300 text-gray-600 hover:bg-gray-50 h-9 text-xs bg-transparent"
            >
              <svg className="w-3 h-3 mr-2" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>
          </div>

          <div className="mt-4 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to ="/login" className="text-[#5D4037] font-bold hover:underline">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
