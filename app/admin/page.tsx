'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  getCurrentUser,
  getAppointments,
  getServices,
  getInvoices,
  getUsers,
  getEnquiries,
  createService,
  deleteService,
  updateAppointment,
  updateInvoice,
  getUserById,
} from '@/lib/db'
import { toast } from 'sonner'
import {
  BarChart3,
  Users,
  Calendar,
  DollarSign,
  Plus,
  Trash2,
  Check,
  X,
  Mail,
} from 'lucide-react'

export default function AdminPanel() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [appointments, setAppointments] = useState<any[]>([])
  const [services, setServices] = useState<any[]>([])
  const [invoices, setInvoices] = useState<any[]>([])
  const [enquiries, setEnquiries] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])

  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: '',
    duration: '',
  })

  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== 'admin') {
      router.push('/')
      return
    }
    setUser(currentUser)
    loadData()
  }, [router])

  const loadData = () => {
    setAppointments(getAppointments())
    setServices(getServices())
    setInvoices(getInvoices())
    setEnquiries(getEnquiries())
    setUsers(getUsers())
  }

  const handleAddService = async () => {
    if (!newService.name || !newService.description || !newService.price || !newService.duration) {
      toast.error('Please fill in all fields')
      return
    }

    try {
      createService({
        name: newService.name,
        description: newService.description,
        price: parseFloat(newService.price),
        duration: parseInt(newService.duration),
      })
      setServices(getServices())
      setNewService({ name: '', description: '', price: '', duration: '' })
      toast.success('Service created successfully')
    } catch (error) {
      toast.error('Failed to create service')
    }
  }

  const handleDeleteService = (id: string) => {
    if (window.confirm('Are you sure?')) {
      deleteService(id)
      setServices(getServices())
      toast.success('Service deleted')
    }
  }

  const handleConfirmAppointment = (id: string) => {
    updateAppointment(id, { status: 'confirmed' })
    setAppointments(getAppointments())
    toast.success('Appointment confirmed')
  }

  const handleRejectAppointment = (id: string) => {
    updateAppointment(id, { status: 'cancelled' })
    setAppointments(getAppointments())
    toast.success('Appointment cancelled')
  }

  const handleMarkPaid = (id: string) => {
    updateInvoice(id, { status: 'paid' })
    setInvoices(getInvoices())
    toast.success('Invoice marked as paid')
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  const stats = [
    {
      icon: Calendar,
      label: 'Total Appointments',
      value: appointments.length,
      color: 'text-blue-600',
    },
    {
      icon: Users,
      label: 'Total Users',
      value: users.length - 1, // Exclude admin
      color: 'text-purple-600',
    },
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: `₹${invoices.reduce((sum, inv) => sum + (inv.status === 'paid' ? inv.amount : 0), 0).toFixed(0)}`,
      color: 'text-green-600',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Style & Shine Salon Admin Panel</h1>

          <p className="text-muted-foreground">Manage your salon operations</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'appointments', label: 'Appointments' },
            { id: 'services', label: 'Services' },
            { id: 'invoices', label: 'Invoices' },
            { id: 'enquiries', label: 'Enquiries' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-foreground border border-primary/20 hover:border-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {stats.map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <Card key={idx} className="p-6 border-primary/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                      </div>
                      <Icon className={`w-12 h-12 ${stat.color} opacity-20`} />
                    </div>
                  </Card>
                )
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Appointments */}
              <Card className="p-6 border-primary/10">
                <h3 className="text-xl font-bold text-foreground mb-4">Recent Appointments</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {appointments.slice(0, 5).map((apt) => (
                    <div key={apt.id} className="p-3 bg-secondary rounded border border-border">
                      <p className="font-medium text-foreground text-sm mb-1">
                        {getUserById(apt.userId)?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(apt.date).toLocaleDateString()} at {apt.time}
                      </p>
                      <div className="mt-2">
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded ${
                            apt.status === 'confirmed'
                              ? 'bg-green-100 text-green-800'
                              : apt.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Pending Invoices */}
              <Card className="p-6 border-primary/10">
                <h3 className="text-xl font-bold text-foreground mb-4">Payment Status</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-secondary rounded border border-border">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground">Paid</span>
                      <span className="text-lg font-bold text-green-600">
                        ${invoices
                          .filter((i) => i.status === 'paid')
                          .reduce((sum, i) => sum + i.amount, 0)
                          .toFixed(2)}
                      </span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{
                          width: `${
                            invoices.length > 0
                              ? (invoices.filter((i) => i.status === 'paid').length /
                                  invoices.length) *
                                100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="p-3 bg-secondary rounded border border-border">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground">Pending</span>
                      <span className="text-lg font-bold text-yellow-600">
                        ${invoices
                          .filter((i) => i.status === 'pending')
                          .reduce((sum, i) => sum + i.amount, 0)
                          .toFixed(2)}
                      </span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="bg-yellow-600 h-2 rounded-full"
                        style={{
                          width: `${
                            invoices.length > 0
                              ? (invoices.filter((i) => i.status === 'pending').length /
                                  invoices.length) *
                                100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Manage Appointments</h3>
            {appointments.length === 0 ? (
              <Card className="p-8 text-center border-primary/10">
                <p className="text-muted-foreground">No appointments yet</p>
              </Card>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {appointments.map((apt) => (
                  <Card key={apt.id} className="p-4 border-primary/10">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">
                          {getUserById(apt.userId)?.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(apt.date).toLocaleDateString()} at {apt.time}
                        </p>
                      </div>
                      {apt.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleConfirmAppointment(apt.id)}
                            className="gap-1"
                          >
                            <Check className="w-4 h-4" />
                            Confirm
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRejectAppointment(apt.id)}
                            className="gap-1 text-red-600"
                          >
                            <X className="w-4 h-4" />
                            Reject
                          </Button>
                        </div>
                      )}
                      {apt.status !== 'pending' && (
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded ${
                            apt.status === 'confirmed'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {apt.status}
                        </span>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <Card className="p-6 border-primary/10">
              <h3 className="text-xl font-bold text-foreground mb-4">Add New Service</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <Input
                  placeholder="Service name"
                  value={newService.name}
                  onChange={(e) =>
                    setNewService({ ...newService, name: e.target.value })
                  }
                />
                <Input
                  placeholder="Description"
                  value={newService.description}
                  onChange={(e) =>
                    setNewService({ ...newService, description: e.target.value })
                  }
                />
                <Input
                  placeholder="Price"
                  type="number"
                  value={newService.price}
                  onChange={(e) =>
                    setNewService({ ...newService, price: e.target.value })
                  }
                />
                <Input
                  placeholder="Duration (minutes)"
                  type="number"
                  value={newService.duration}
                  onChange={(e) =>
                    setNewService({ ...newService, duration: e.target.value })
                  }
                />
              </div>
              <Button onClick={handleAddService} className="gap-2">
                <Plus className="w-4 h-4" />
                Add Service
              </Button>
            </Card>

            <div className="space-y-3">
              <h3 className="text-xl font-bold text-foreground">Current Services</h3>
              {services.map((service) => (
                <Card key={service.id} className="p-4 border-primary/10">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{service.name}</p>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        ₹{service.price.toFixed(0)} • {service.duration} min
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteService(service.id)}
                      className="text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Invoices Tab */}
        {activeTab === 'invoices' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Invoices</h3>
            {invoices.length === 0 ? (
              <Card className="p-8 text-center border-primary/10">
                <p className="text-muted-foreground">No invoices yet</p>
              </Card>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {invoices.map((invoice) => (
                  <Card key={invoice.id} className="p-4 border-primary/10">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-foreground">
                          Invoice #{invoice.id.slice(0, 8)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ₹{invoice.amount.toFixed(0)}
                        </p>
                      </div>
                      {invoice.status === 'pending' ? (
                        <Button
                          size="sm"
                          onClick={() => handleMarkPaid(invoice.id)}
                        >
                          Mark as Paid
                        </Button>
                      ) : (
                        <span className="text-sm font-medium text-green-600">
                          Paid
                        </span>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Enquiries Tab */}
        {activeTab === 'enquiries' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Customer Enquiries</h3>
            {enquiries.length === 0 ? (
              <Card className="p-8 text-center border-primary/10">
                <p className="text-muted-foreground">No enquiries yet</p>
              </Card>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {enquiries.map((enquiry) => (
                  <Card key={enquiry.id} className="p-4 border-primary/10">
                    <div className="mb-3">
                      <p className="font-semibold text-foreground">{enquiry.name}</p>
                      <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                        <a href={`mailto:${enquiry.email}`} className="text-primary hover:underline flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          {enquiry.email}
                        </a>
                        {enquiry.phone && <span>{enquiry.phone}</span>}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{enquiry.message}</p>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
