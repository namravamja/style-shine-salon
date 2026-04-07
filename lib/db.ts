// Mock database using localStorage
export interface User {
  id: string
  name: string
  email: string
  password: string
  phone: string
  role: 'user' | 'admin'
  createdAt: string
}

export interface Service {
  id: string
  name: string
  description: string
  price: number
  duration: number // in minutes
  createdAt: string
}

export interface Appointment {
  id: string
  userId: string
  serviceId: string
  date: string
  time: string
  status: 'pending' | 'confirmed' | 'cancelled'
  notes?: string
  createdAt: string
}

export interface Invoice {
  id: string
  appointmentId: string
  userId: string
  amount: number
  status: 'pending' | 'paid' | 'cancelled'
  createdAt: string
}

export interface Enquiry {
  id: string
  name: string
  email: string
  phone: string
  message: string
  createdAt: string
}

const DB_KEYS = {
  USERS: 'salon_users',
  SERVICES: 'salon_services',
  APPOINTMENTS: 'salon_appointments',
  INVOICES: 'salon_invoices',
  ENQUIRIES: 'salon_enquiries',
  CURRENT_USER: 'salon_current_user',
}

// Initialize default data
export const initializeDatabase = () => {
  if (typeof window === 'undefined') return

  // Initialize services if not exists
  if (!localStorage.getItem(DB_KEYS.SERVICES)) {
    const defaultServices: Service[] = [
      {
        id: '1',
        name: 'Haircut',
        description: 'Professional haircut and styling',
        price: 3750,
        duration: 30,
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Hair Coloring',
        description: 'Full hair coloring service',
        price: 7050,
        duration: 60,
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        name: 'Manicure',
        description: 'Nail care and polish',
        price: 2500,
        duration: 30,
        createdAt: new Date().toISOString(),
      },
      {
        id: '4',
        name: 'Pedicure',
        description: 'Foot care and nail polish',
        price: 2900,
        duration: 30,
        createdAt: new Date().toISOString(),
      },
      {
        id: '5',
        name: 'Facial',
        description: 'Relaxing facial treatment',
        price: 4999,
        duration: 45,
        createdAt: new Date().toISOString(),
      },
      {
        id: '6',
        name: 'Massage',
        description: 'Full body massage',
        price: 5800,
        duration: 60,
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(defaultServices))
  }

  // Initialize admin user if not exists
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    const adminUser: User = {
      id: 'admin1',
      name: 'Admin User',
      email: 'admin@salon.com',
      password: 'admin123', // In production, this would be hashed
      phone: '555-0000',
      role: 'admin',
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify([adminUser]))
  }

  // Initialize empty arrays for other data
  if (!localStorage.getItem(DB_KEYS.APPOINTMENTS)) {
    localStorage.setItem(DB_KEYS.APPOINTMENTS, JSON.stringify([]))
  }
  if (!localStorage.getItem(DB_KEYS.INVOICES)) {
    localStorage.setItem(DB_KEYS.INVOICES, JSON.stringify([]))
  }
  if (!localStorage.getItem(DB_KEYS.ENQUIRIES)) {
    localStorage.setItem(DB_KEYS.ENQUIRIES, JSON.stringify([]))
  }
}

// User operations
export const createUser = (user: Omit<User, 'id' | 'createdAt'>): User => {
  const users = getUsers()
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users))
  return newUser
}

export const getUsers = (): User[] => {
  try {
    return JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]')
  } catch {
    return []
  }
}

export const getUserById = (id: string): User | null => {
  const users = getUsers()
  return users.find((u) => u.id === id) || null
}

export const getUserByEmail = (email: string): User | null => {
  const users = getUsers()
  return users.find((u) => u.email === email) || null
}

export const updateUser = (id: string, updates: Partial<User>): User | null => {
  const users = getUsers()
  const index = users.findIndex((u) => u.id === id)
  if (index === -1) return null
  users[index] = { ...users[index], ...updates }
  localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users))
  return users[index]
}

// Service operations
export const getServices = (): Service[] => {
  try {
    return JSON.parse(localStorage.getItem(DB_KEYS.SERVICES) || '[]')
  } catch {
    return []
  }
}

export const getServiceById = (id: string): Service | null => {
  const services = getServices()
  return services.find((s) => s.id === id) || null
}

export const createService = (service: Omit<Service, 'id' | 'createdAt'>): Service => {
  const services = getServices()
  const newService: Service = {
    ...service,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  services.push(newService)
  localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(services))
  return newService
}

export const updateService = (id: string, updates: Partial<Service>): Service | null => {
  const services = getServices()
  const index = services.findIndex((s) => s.id === id)
  if (index === -1) return null
  services[index] = { ...services[index], ...updates }
  localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(services))
  return services[index]
}

export const deleteService = (id: string): boolean => {
  const services = getServices()
  const filtered = services.filter((s) => s.id !== id)
  if (filtered.length === services.length) return false
  localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(filtered))
  return true
}

// Appointment operations
export const getAppointments = (): Appointment[] => {
  try {
    return JSON.parse(localStorage.getItem(DB_KEYS.APPOINTMENTS) || '[]')
  } catch {
    return []
  }
}

export const getAppointmentsByUserId = (userId: string): Appointment[] => {
  const appointments = getAppointments()
  return appointments.filter((a) => a.userId === userId)
}

export const createAppointment = (
  appointment: Omit<Appointment, 'id' | 'createdAt'>
): Appointment => {
  const appointments = getAppointments()
  const newAppointment: Appointment = {
    ...appointment,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  appointments.push(newAppointment)
  localStorage.setItem(DB_KEYS.APPOINTMENTS, JSON.stringify(appointments))
  return newAppointment
}

export const updateAppointment = (
  id: string,
  updates: Partial<Appointment>
): Appointment | null => {
  const appointments = getAppointments()
  const index = appointments.findIndex((a) => a.id === id)
  if (index === -1) return null
  appointments[index] = { ...appointments[index], ...updates }
  localStorage.setItem(DB_KEYS.APPOINTMENTS, JSON.stringify(appointments))
  return appointments[index]
}

export const deleteAppointment = (id: string): boolean => {
  const appointments = getAppointments()
  const filtered = appointments.filter((a) => a.id !== id)
  if (filtered.length === appointments.length) return false
  localStorage.setItem(DB_KEYS.APPOINTMENTS, JSON.stringify(filtered))
  return true
}

// Invoice operations
export const getInvoices = (): Invoice[] => {
  try {
    return JSON.parse(localStorage.getItem(DB_KEYS.INVOICES) || '[]')
  } catch {
    return []
  }
}

export const createInvoice = (invoice: Omit<Invoice, 'id' | 'createdAt'>): Invoice => {
  const invoices = getInvoices()
  const newInvoice: Invoice = {
    ...invoice,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  invoices.push(newInvoice)
  localStorage.setItem(DB_KEYS.INVOICES, JSON.stringify(invoices))
  return newInvoice
}

export const updateInvoice = (id: string, updates: Partial<Invoice>): Invoice | null => {
  const invoices = getInvoices()
  const index = invoices.findIndex((i) => i.id === id)
  if (index === -1) return null
  invoices[index] = { ...invoices[index], ...updates }
  localStorage.setItem(DB_KEYS.INVOICES, JSON.stringify(invoices))
  return invoices[index]
}

// Enquiry operations
export const getEnquiries = (): Enquiry[] => {
  try {
    return JSON.parse(localStorage.getItem(DB_KEYS.ENQUIRIES) || '[]')
  } catch {
    return []
  }
}

export const createEnquiry = (enquiry: Omit<Enquiry, 'id' | 'createdAt'>): Enquiry => {
  const enquiries = getEnquiries()
  const newEnquiry: Enquiry = {
    ...enquiry,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  enquiries.push(newEnquiry)
  localStorage.setItem(DB_KEYS.ENQUIRIES, JSON.stringify(enquiries))
  return newEnquiry
}

// Session operations
export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(user))
  } else {
    localStorage.removeItem(DB_KEYS.CURRENT_USER)
  }
}

export const getCurrentUser = (): User | null => {
  try {
    const user = localStorage.getItem(DB_KEYS.CURRENT_USER)
    return user ? JSON.parse(user) : null
  } catch {
    return null
  }
}
