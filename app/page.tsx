'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { initializeDatabase, getServices } from '@/lib/db'
import { Sparkles, Clock, Users, Star, MapPin, Phone, Mail, Award, Heart, Zap, ChevronRight } from 'lucide-react'

export default function Home() {
  const [services, setServices] = useState<any[]>([])

  useEffect(() => {
    initializeDatabase()
    const allServices = getServices()
    setServices(allServices.slice(0, 3))
  }, [])

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '10+', label: 'Expert Staff' },
    { number: '5+', label: 'Years Experience' },
    { number: '1000+', label: 'Appointments Done' },
  ]

  const whyChooseUs = [
    {
      icon: Award,
      title: 'Expert Professionals',
      description: 'Our certified stylists bring years of experience and passion to every service'
    },
    {
      icon: Sparkles,
      title: 'Premium Products',
      description: 'We use only the highest quality products for your safety and satisfaction'
    },
    {
      icon: Heart,
      title: 'Hygienic Environment',
      description: 'Cleanliness and safety are our top priorities in every treatment'
    },
    {
      icon: Zap,
      title: 'Affordable Luxury',
      description: 'Premium beauty services at prices that make luxury accessible to you'
    },
  ]

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Owner & Head Stylist',
      experience: '12 years',
      image: '/team-about.jpg',
    },
    {
      name: 'Emma Davis',
      role: 'Senior Stylist',
      experience: '8 years',
      image: '/team-about.jpg',
    },
    {
      name: 'Lisa Wong',
      role: 'Beauty Specialist',
      experience: '6 years',
      image: '/team-about.jpg',
    },
  ]

  const testimonials = [
    {
      name: 'Jessica M.',
      rating: 5,
      text: 'Absolutely love my haircut! Sarah is a genius with scissors and makes you feel so welcome.',
      image: '/team-about.jpg',
    },
    {
      name: 'Amanda T.',
      rating: 5,
      text: 'The facial was incredible. My skin has never felt better. Will definitely be back!',
      image: '/team-about.jpg',
    },
    {
      name: 'Michelle L.',
      rating: 5,
      text: 'Best salon experience I have had. Professional, welcoming, and amazing service.',
      image: '/team-about.jpg',
    },
  ]

  const serviceImages: Record<string, string> = {
    'Hair Styling': '/service-hair.jpg',
    'Manicure': '/service-nails.jpg',
    'Pedicure': '/service-nails.jpg',
    'Facial': '/service-skincare.jpg',
    'Makeup': '/service-makeup.jpg',
    'Massage': '/service-skincare.jpg',
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-secondary via-white to-background overflow-hidden pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div>
                <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight mb-4">
                  Welcome to Style & Shine Salon
                </h1>
                <p className="text-2xl text-primary font-semibold mb-3">Luxury You Deserve</p>
                <p className="text-lg text-muted-foreground">
                  Luxury beauty and grooming experience tailored just for you. Discover the perfect blend of premium care and affordability.
                </p>
              </div>

              {/* Floating Badges */}
              <div className="flex gap-4 flex-wrap">
                <div className="bg-primary/10 rounded-full px-4 py-2 border border-primary/20">
                  <p className="text-sm font-semibold text-primary">Top Rated Salon</p>
                </div>
                <div className="bg-primary/10 rounded-full px-4 py-2 border border-primary/20">
                  <p className="text-sm font-semibold text-primary">Premium Care</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/book" className="flex-1">
                  <Button size="lg" className="w-full gap-2 shadow-lg hover:shadow-xl">
                    <Sparkles className="w-5 h-5" />
                    Book Appointment
                  </Button>
                </Link>
                <Link href="/services" className="flex-1">
                  <Button size="lg" variant="outline" className="w-full gap-2">
                    Explore Services
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-[560px] hidden lg:block">
              <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/hero-banner.jpg"
                  alt="Luxury Salon Interior"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Featured Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular beauty and wellness treatments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {services.map((service) => (
              <Card key={service.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-primary/10 group cursor-pointer">
                <div className="relative h-64 bg-primary/10 overflow-hidden">
                  <Image
                    src={serviceImages[service.name] || '/service-skincare.jpg'}
                    alt={service.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-3">{service.name}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration} minutes</span>
                    </div>
                    <p className="text-2xl font-bold text-primary">₹{service.price.toFixed(0)}</p>
                  </div>
                  <Link href="/book">
                    <Button variant="outline" className="w-full">Book Now</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button variant="outline" size="lg" className="gap-2">
                View All Services
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Style & Shine?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the difference with our premium salon services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon
              return (
                <Card key={idx} className="p-6 hover:shadow-lg transition-all duration-200 border-primary/10 hover:-translate-y-1">
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Expert professionals dedicated to your beauty and wellness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="text-center group cursor-pointer">
                <div className="relative h-80 mb-6 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {idx === 0 && (
                    <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Owner
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.experience} experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Booking CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Ready for Your Transformation?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who trust Style & Shine Salon with their beauty and wellness needs.
          </p>
          <Link href="/book">
            <Button size="lg" variant="secondary" className="gap-2 shadow-lg hover:shadow-xl">
              Book Appointment Now
              <ChevronRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real reviews from our happy customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="p-8 border-primary/10 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.text}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview Section */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">123 Beauty Street, Style City, SC 12345</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p className="text-muted-foreground">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">info@styleandshine.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <Card className="p-8 border-primary/10">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Quick Inquiry</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary outline-none transition"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary outline-none transition"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary outline-none transition resize-none"
                />
                <Button className="w-full">Send Message</Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-semibold mb-4 text-lg">Style & Shine</h3>
              <p className="text-white/70 text-sm">Luxury beauty and grooming experience tailored for you. Luxury You Deserve.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="text-white/70 text-sm space-y-2">
                <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition">Pricing</Link></li>
                <li><Link href="/about" className="hover:text-white transition">About</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="text-white/70 text-sm space-y-2">
                <li>Hair Styling</li>
                <li>Facial Treatments</li>
                <li>Nail Care</li>
                <li>Spa Services</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hours</h4>
              <ul className="text-white/70 text-sm space-y-2">
                <li>Mon-Fri: 9AM - 7PM</li>
                <li>Sat: 10AM - 6PM</li>
                <li>Sun: Closed</li>
                <li>Book: Available 24/7</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-white/70 text-sm">
            <p>&copy; 2024 Style & Shine Salon. Luxury You Deserve. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
