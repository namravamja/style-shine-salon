'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  getServices,
  createAppointment,
  getCurrentUser,
  createInvoice,
} from '@/lib/db'
import { toast } from 'sonner'
import { ChevronRight, ChevronLeft, Check } from 'lucide-react'

export default function BookAppointment() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [services, setServices] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)

  const [formData, setFormData] = useState({
    serviceId: '',
    date: '',
    time: '',
    notes: '',
  })

  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      toast.error('Please login to book an appointment')
      router.push('/login')
      return
    }
    setUser(currentUser)
    setServices(getServices())
  }, [router])

  const handleServiceSelect = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      serviceId,
    }))
    setStep(2)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (!formData.serviceId || !formData.date || !formData.time) {
        toast.error('Please fill in all required fields')
        setIsLoading(false)
        return
      }

      // Create appointment
      const appointment = createAppointment({
        userId: user.id,
        serviceId: formData.serviceId,
        date: formData.date,
        time: formData.time,
        status: 'pending',
        notes: formData.notes,
      })

      // Get service price
      const service = services.find((s) => s.id === formData.serviceId)

      // Create invoice
      createInvoice({
        appointmentId: appointment.id,
        userId: user.id,
        amount: service.price,
        status: 'pending',
      })

      toast.success('Appointment booked successfully! Awaiting confirmation.')
      router.push('/dashboard')
    } catch (error) {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  const selectedService = services.find((s) => s.id === formData.serviceId)

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary to-white py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Book at Style & Shine Salon</h1>
          <p className="text-lg text-primary font-semibold mb-2">Luxury You Deserve</p>
          <p className="text-muted-foreground">Complete these steps to schedule your visit</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm shadow-md transition-all ${
                  s <= step
                    ? 'bg-gradient-to-br from-primary to-primary/80 text-white shadow-lg'
                    : 'bg-border text-muted-foreground'
                }`}
              >
                {s < step ? <Check className="w-6 h-6" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`h-1 w-12 transition-all duration-300 ${
                    s < step ? 'bg-gradient-to-r from-primary to-primary/80' : 'bg-border'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card className="p-8 border-primary/10 shadow-lg hover:shadow-xl transition-shadow">
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Select a Service</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      formData.serviceId === service.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <h3 className="font-semibold text-foreground mb-1">{service.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {service.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        {service.duration} min
                      </span>
                      <span className="font-bold text-primary">
                        ₹{service.price.toFixed(0)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Choose Date & Time */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Choose Date & Time</h2>
              {selectedService && (
                <div className="mb-6 p-4 bg-secondary rounded-lg border border-primary/20">
                  <p className="text-sm text-muted-foreground">Selected Service:</p>
                  <p className="text-lg font-semibold text-foreground">
                    {selectedService.name} - ₹{selectedService.price.toFixed(0)}
                  </p>
                </div>
              )}
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Preferred Date
                  </label>
                  <Input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Preferred Time
                  </label>
                  <Input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                  />
                </div>
              </form>
              <div className="flex gap-3 mt-8">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="flex-1"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="flex-1"
                  disabled={!formData.date || !formData.time}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Review & Confirm */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Review Your Booking</h2>
              <div className="space-y-4 mb-6">
                {selectedService && (
                  <>
                    <div className="p-4 bg-secondary rounded-lg border border-primary/20">
                      <p className="text-sm text-muted-foreground mb-1">Service</p>
                      <p className="text-lg font-semibold text-foreground">
                        {selectedService.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {selectedService.duration} minutes - ₹{selectedService.price.toFixed(0)}
                      </p>
                    </div>
                    <div className="p-4 bg-secondary rounded-lg border border-primary/20">
                      <p className="text-sm text-muted-foreground mb-1">Date & Time</p>
                      <p className="text-lg font-semibold text-foreground">
                        {new Date(formData.date).toLocaleDateString()} at {formData.time}
                      </p>
                    </div>
                    {formData.notes && (
                      <div className="p-4 bg-secondary rounded-lg border border-primary/20">
                        <p className="text-sm text-muted-foreground mb-1">Additional Notes</p>
                        <p className="text-foreground">{formData.notes}</p>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-1">
                  Additional Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any special requests or allergies?"
                  rows={3}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="flex-1"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1"
                  disabled={isLoading}
                >
                  {isLoading ? 'Confirming...' : 'Confirm Booking'}
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
