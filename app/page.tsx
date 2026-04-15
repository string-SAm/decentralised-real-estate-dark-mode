'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, ChevronRight, Coins, Home, LineChart } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { HeroCarousel } from '@/components/hero-carousel'
import { properties } from '@/lib/properties-data'

const steps = [
  { icon: Home,       title: "Choose a Property",  description: "Browse our curated selection of premium real estate opportunities." },
  { icon: Coins,      title: "Invest with Crypto",  description: "Use cryptocurrency to purchase fractional ownership in properties." },
  { icon: LineChart,  title: "Track Performance",   description: "Monitor your investments and returns in real-time through our dashboard." },
  { icon: Building2,  title: "Grow Your Portfolio", description: "Diversify your investments across multiple properties and locations." },
]

const footerLinks = [
  { heading: "Company",   links: ["About", "Careers", "Contact"] },
  { heading: "Resources", links: ["Blog", "Whitepaper", "FAQ"] },
  { heading: "Legal",     links: ["Privacy Policy", "Terms of Service"] },
  { heading: "Connect",   links: ["Twitter", "LinkedIn", "Telegram"] },
]

export default function Page() {
  return (
    <div className="min-h-screen page-bg">

      {/* Hero */}
      <div className="relative h-[80vh]">
        <HeroCarousel />
        <div className="relative z-20 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-lg">
              <span className="block">Invest in Real Estate</span>
              <span className="block text-blue-400">with Blockchain</span>
            </h1>
            <p className="mt-4 text-gray-200 sm:text-lg md:text-xl max-w-xl sm:mx-auto lg:mx-0 drop-shadow">
              BlockEstate revolutionizes property investment through fractional ownership.
              Invest in premium real estate with cryptocurrency, starting from just $100.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-center lg:justify-start">
              <Button size="lg" className="bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg shadow-blue-500/30">
                Start Investing <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="section-alt py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold dark:text-white text-gray-900">Featured Properties</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {properties.map((property) => (
              <Card key={property.id} className="overflow-hidden card-bg border">
                <Image src={property.image} alt={property.title} width={400} height={200} className="w-full h-48 object-cover" />
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold dark:text-white text-gray-900">{property.title}</h3>
                  <p className="text-sm dark:text-gray-300 text-gray-600 mt-1">{property.location}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-[#3B82F6] font-bold">${property.price.toLocaleString()}</span>
                    <span className="text-[#10B981] text-sm font-medium">ROI: {property.roi}%</span>
                  </div>
                  <Link href={`/property/${property.id}`}>
                    <Button className="w-full mt-4 bg-[#3B82F6] hover:bg-[#2563EB] text-white">View Details</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="page-bg py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold dark:text-white text-gray-900 text-center">How It Works</h2>
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, description }) => (
              <div key={title} className="text-center group">
                <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold dark:text-white text-gray-900">{title}</h3>
                <p className="mt-2 text-sm dark:text-gray-400 text-gray-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-bg border-t dark:border-gray-700 border-indigo-100">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {footerLinks.map(({ heading, links }) => (
              <div key={heading}>
                <h3 className="text-sm font-semibold dark:text-gray-400 text-gray-500 tracking-wider uppercase">{heading}</h3>
                <ul className="mt-4 space-y-4">
                  {links.map((label) => (
                    <li key={label}>
                      <Link href="#" className="text-base dark:text-gray-300 text-gray-600 hover:text-blue-500 transition-colors">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t dark:border-gray-700 border-indigo-100 pt-8">
            <p className="text-base dark:text-gray-400 text-gray-500 xl:text-center">&copy; 2024 BlockEstate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}