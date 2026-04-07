'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { getServices } from '@/lib/db'
import { Card } from '@/components/ui/card'
import { Clock } from 'lucide-react'

const serviceImages: Record<string, string> = {
  'Hair Styling': '/service-hair.jpg',
  'Manicure': '/service-nails.jpg',
  'Pedicure': '/service-nails.jpg',
  'Facial': '/service-skincare.jpg',
  'Makeup': '/service-makeup.jpg',
  'Massage': '/service-skincare.jpg',
}

export default function Services() {
  const [services, setServices] = useState<any[]>([])

  useEffect(() => {
    setServices(getServices())
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Style & Shine Salon Services</h1>

          <p className="text-lg text-muted-foreground">
            Discover our wide range of professional beauty and wellness services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden hover:shadow-xl transition-shadow border-primary/10 flex flex-col">
              <div className="relative h-48 bg-primary/10">
                <Image
                  src={serviceImages[service.name] || '/service-skincare.jpg'}
                  alt={service.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-4 flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.name}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration} min</span>
                  </div>
                  <div className="text-xl font-bold text-primary">
                    ₹{service.price.toFixed(0)}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
