'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  getCurrentUser,
  getAppointmentsByUserId,
  getServiceById,
  deleteAppointment,
  updateUser,
} from '@/lib/db'
import { toast } from 'sonner'
import { Calendar, Clock, DollarSign, User, Edit2, Trash2, Plus } from 'lucide-react'
import Link from 'next/link'

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [appointments, setAppointments] = useState<any[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState<any>({})

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push('/login')
      return
    }
    setUser(currentUser)
    setEditData(currentUser)
    loadAppointments(currentUser.id)
  }, [router])

  const loadAppointments = (userId: string) => {
    const userAppointments = getAppointmentsByUserId(userId)
    const enrichedAppointments = userAppointments.map((apt) => ({
      ...apt,
      service: getServiceById(apt.serviceId),
    }))
    setAppointments(enrichedAppointments)
  }

  const handleDeleteAppointment = (appointmentId: string) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      deleteAppointment(appointmentId)
      setAppointments(appointments.filter((a) => a.id !== appointmentId))
      toast.success('Appointment cancelled')
    }
  }

  const handleUpdateProfile = () => {
    if (user) {
      updateUser(user.id, editData)
      setUser(editData)
      setIsEditing(false)
      toast.success('Profile updated successfully')
    }
  }

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setEditData((prev: any) => ({
      ...prev,
      [name]: value,
    }))
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-1">My Dashboard at Style & Shine Salon</h1>
            <p className="text-sm text-primary font-semibold mb-2">Luxury You Deserve</p>
            <p className="text-muted-foreground">Welcome back, {user.name}!</p>
          </div>
          <Link href="/book">
            <Button size="lg" className="gap-2 w-full sm:w-auto">
              <Plus className="w-5 h-5" />
              Book New Appointment
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <Card className="p-6 border-primary/10 lg:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">{user.name}</h2>
                <p className="text-sm text-muted-foreground">Member</p>
              </div>
            </div>

            {!isEditing ? (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-medium text-foreground break-all">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <p className="font-medium text-foreground">{user.phone}</p>
                </div>
                <Button
                  variant="outline"
                  className="w-full gap-2"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground block mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={editData.name}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground block mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={editData.phone}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setIsEditing(false)
                      setEditData(user)
                    }}
                  >
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handleUpdateProfile}>
                    Save
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Appointments Section */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-6">My Appointments</h2>

            {appointments.length === 0 ? (
              <Card className="p-8 border-primary/10 text-center">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">No appointments scheduled yet</p>
                <Link href="/book">
                  <Button>Book Your First Appointment</Button>
                </Link>
              </Card>
            ) : (
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <Card
                    key={appointment.id}
                    className="p-6 border-primary/10 hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {appointment.service?.name}
                        </h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date(appointment.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {appointment.time} ({appointment.service?.duration} min)
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">
                            ₹{appointment.service?.price.toFixed(0)}
                          </p>
                          <p
                            className={`text-sm font-medium ${
                              appointment.status === 'confirmed'
                                ? 'text-green-600'
                                : appointment.status === 'pending'
                                ? 'text-yellow-600'
                                : 'text-red-600'
                            }`}
                          >
                            {appointment.status.charAt(0).toUpperCase() +
                              appointment.status.slice(1)}
                          </p>
                        </div>
                        {appointment.status !== 'cancelled' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteAppointment(appointment.id)}
                            className="gap-1 text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                    {appointment.notes && (
                      <div className="mt-4 p-3 bg-secondary rounded border border-border">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">Notes:</span> {appointment.notes}
                        </p>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
