'use client'

import Image from 'next/image'
import { Card } from '@/components/ui/card'
import { Users, Award, Heart, Target } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Customer Care',
      description: 'We prioritize your satisfaction and comfort above all else',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality services',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Highly trained and certified beauty professionals',
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'Always using the latest techniques and products',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">About Style & Shine Salon</h1>
          <p className="text-xl text-primary font-semibold mb-4">Luxury You Deserve</p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our story and commitment to beauty and wellness
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="relative rounded-2xl overflow-hidden h-96 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Image
              src="/team-about.jpg"
              alt="Professional Salon Team"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Style & Shine Salon was founded with a passion for beauty and wellness. 
                We believe that luxury is a right, not a privilege. That&apos;s why our mission is simple: 
                to provide exceptional beauty services at affordable prices in a welcoming and relaxing environment.
              </p>
              <p className="text-muted-foreground">
                We&apos;ve grown to become the go-to destination for quality beauty services, 
                known for our expert staff, premium products, and personalized service. 
                At Style & Shine Salon, you truly get the Luxury You Deserve.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Key Milestones</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ 2010 - Salon Founded</li>
                <li>✓ 2013 - Expanded to second location</li>
                <li>✓ 2018 - Launched online booking system</li>
                <li>✓ 2024 - Over 5,000 satisfied customers</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <Card key={idx} className="p-6 border-primary/10 text-center">
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </Card>
              )
            })}
          </div>
        </div>

        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 p-12 border-primary/20 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our expert team consists of certified beauty professionals with years of experience. 
            Each member is dedicated to making you feel beautiful and confident.
          </p>
          <p className="text-lg font-semibold text-primary">15+ Certified Professionals</p>
        </Card>
      </div>
    </div>
  )
}
