"use client"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ChangeAreaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ChangeAreaModal({ open, onOpenChange }: ChangeAreaModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden gap-0 [&>button]:hidden">
        <DialogHeader className="p-4 border-b">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-normal text-gray-700">Change Area</DialogTitle>
            <DialogClose asChild>
              <button className="text-gray-400 hover:text-gray-500">
                <X className="h-5 w-5" />
                <span className="sr-only">Close</span>
              </button>
            </DialogClose>
          </div>
        </DialogHeader>

        <div className="p-6">
          <Select defaultValue="marla">
            <SelectTrigger className="w-full h-10 border-gray-300 rounded text-gray-700">
              <SelectValue placeholder="Select unit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="marla">Marla</SelectItem>
              <SelectItem value="sqft">Square Feet</SelectItem>
              <SelectItem value="sqyd">Square Yards</SelectItem>
              <SelectItem value="sqm">Square Meters</SelectItem>
              <SelectItem value="kanal">Kanal</SelectItem>
            </SelectContent>
          </Select>

          <div className="mt-8 flex justify-end">
            <Button
              className="bg-primary hover:bg-primary/90 text-white font-bold px-8"
              onClick={() => onOpenChange(false)}
            >
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}


interface ChangeCurrencyModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ChangeCurrencyModal({ open, onOpenChange }: ChangeCurrencyModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden gap-0 [&>button]:hidden">
        <DialogHeader className="p-4 border-b">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-normal text-gray-700">Change Currency</DialogTitle>
            <DialogClose asChild>
              <button className="text-gray-400 hover:text-gray-500">
                <X className="h-5 w-5" />
                <span className="sr-only">Close</span>
              </button>
            </DialogClose>
          </div>
        </DialogHeader>

        <div className="p-6">
          <Select defaultValue="pkr">
            <SelectTrigger className="w-full h-10 border-gray-300 rounded text-gray-700">
              <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pkr">Pakistan (PKR)</SelectItem>
              <SelectItem value="cad">Canadian Dollar (CAD)</SelectItem>
              <SelectItem value="sar">Saudi Arabia (SAR)</SelectItem>
              <SelectItem value="aed">United Arab Emirates (AED)</SelectItem>
              <SelectItem value="gbp">United Kingdom (GBP)</SelectItem>
              <SelectItem value="usd">United States (USD)</SelectItem>
            </SelectContent>
          </Select>

          <div className="mt-8 flex justify-end">
            <Button
              className="bg-primary hover:bg-primary/90 text-white font-bold px-8"
              onClick={() => onOpenChange(false)}
            >
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
