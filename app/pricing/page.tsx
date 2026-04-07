'use client'

import { useEffect, useState } from 'react'
import { getServices } from '@/lib/db'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Check } from 'lucide-react'

export default function Pricing() {
  const [services, setServices] = useState<any[]>([])

  useEffect(() => {
    setServices(getServices())
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Style & Shine Salon Pricing</h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            All our prices are fixed and transparent. No hidden charges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.id} className="p-6 border-primary/10 hover:shadow-lg transition-shadow flex flex-col">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">{service.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{service.description}</p>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-primary mb-1">
                    ₹{service.price.toFixed(0)}
                  </div>
                  <p className="text-sm text-muted-foreground">{service.duration} minutes</p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Professional service</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Premium products</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Expert stylists</span>
                  </li>
                </ul>
              </div>
              <Link href="/book" className="w-full">
                <Button className="w-full">Book Now</Button>
              </Link>
            </Card>
          ))}
        </div>

        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 p-8 mt-12 border-primary/20">
          <h3 className="text-2xl font-bold text-foreground mb-4">Special Packages</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Bridal Package</h4>
              <p className="text-sm text-muted-foreground mb-2">
                Hair, makeup, and complete beauty treatment for your special day
              </p>
              <p className="text-lg font-bold text-primary">₹24,917</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Spa Package</h4>
              <p className="text-sm text-muted-foreground mb-2">
                Relaxing spa treatment including massage and facial
              </p>
              <p className="text-lg font-bold text-primary">₹12,367</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
