import { z } from 'zod';

// User schemas
export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.enum(['admin', 'manager', 'staff', 'guest']),
  isActive: z.boolean(),
  avatar: z.string().url().optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateUserSchema = UserSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
}).extend({
  password: z.string().min(8)
});

export const UpdateUserSchema = CreateUserSchema.partial().omit({
  password: true
});

// Property schemas
export const PropertySchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  type: z.enum(['hotel', 'villa', 'apartment', 'resort', 'hostel', 'bed_breakfast']),
  address: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string().optional(),
    postalCode: z.string(),
    country: z.string(),
    coordinates: z.object({
      latitude: z.number(),
      longitude: z.number()
    }).optional()
  }),
  description: z.string(),
  amenities: z.array(z.string()),
  images: z.array(z.string().url()),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreatePropertySchema = PropertySchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

// Room schemas
export const RoomSchema = z.object({
  id: z.string(),
  propertyId: z.string(),
  number: z.string(),
  type: z.enum(['standard', 'deluxe', 'suite', 'villa', 'studio', 'apartment']),
  capacity: z.number().positive(),
  bedConfiguration: z.object({
    king: z.number().optional(),
    queen: z.number().optional(),
    double: z.number().optional(),
    single: z.number().optional(),
    sofa: z.number().optional()
  }),
  amenities: z.array(z.string()),
  baseRate: z.number().positive(),
  status: z.enum(['available', 'occupied', 'maintenance', 'out_of_order', 'cleaning']),
  floor: z.number().optional(),
  size: z.number().positive(),
  images: z.array(z.string().url()),
  isActive: z.boolean()
});

export const CreateRoomSchema = RoomSchema.omit({
  id: true
});

// Reservation schemas
export const ReservationSchema = z.object({
  id: z.string(),
  confirmationCode: z.string(),
  propertyId: z.string(),
  roomId: z.string(),
  guestId: z.string(),
  checkIn: z.date(),
  checkOut: z.date(),
  nights: z.number().positive(),
  adults: z.number().positive(),
  children: z.number().min(0),
  status: z.enum(['pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled', 'no_show']),
  totalAmount: z.number().positive(),
  currency: z.enum(['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD']),
  paymentStatus: z.enum(['pending', 'partial', 'paid', 'refunded', 'failed']),
  specialRequests: z.string().optional(),
  source: z.enum(['direct', 'booking_com', 'airbnb', 'expedia', 'phone', 'walk_in']),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateReservationSchema = ReservationSchema.omit({
  id: true,
  confirmationCode: true,
  nights: true,
  createdAt: true,
  updatedAt: true
}).refine(
  (data) => data.checkOut > data.checkIn,
  {
    message: "Check-out date must be after check-in date",
    path: ["checkOut"]
  }
);

// Guest schemas
export const GuestSchema = z.object({
  id: z.string(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string(),
  nationality: z.string().optional(),
  dateOfBirth: z.date().optional(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string().optional(),
    postalCode: z.string(),
    country: z.string()
  }).optional(),
  preferences: z.object({
    roomType: z.enum(['standard', 'deluxe', 'suite', 'villa', 'studio', 'apartment']).optional(),
    floor: z.enum(['low', 'high']).optional(),
    bedType: z.enum(['king', 'queen', 'twin']).optional(),
    smokingAllowed: z.boolean(),
    dietaryRestrictions: z.array(z.string()).optional(),
    specialRequests: z.array(z.string()).optional()
  }),
  loyaltyLevel: z.enum(['bronze', 'silver', 'gold', 'platinum']),
  totalStays: z.number().min(0),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateGuestSchema = GuestSchema.omit({
  id: true,
  loyaltyLevel: true,
  totalStays: true,
  createdAt: true,
  updatedAt: true
});

// Task schemas
export const TaskSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string(),
  type: z.enum(['maintenance', 'housekeeping', 'guest_service', 'administrative', 'inspection']),
  priority: z.enum(['low', 'normal', 'high', 'urgent']),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']),
  assignedTo: z.string().optional(),
  propertyId: z.string().optional(),
  roomId: z.string().optional(),
  reservationId: z.string().optional(),
  dueDate: z.date().optional(),
  completedAt: z.date().optional(),
  estimatedDuration: z.number().positive(),
  actualDuration: z.number().positive().optional(),
  notes: z.string().optional(),
  attachments: z.array(z.string().url()).optional(),
  createdBy: z.string(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateTaskSchema = TaskSchema.omit({
  id: true,
  completedAt: true,
  actualDuration: true,
  createdAt: true,
  updatedAt: true
});

// Service request schemas
export const ServiceRequestSchema = z.object({
  id: z.string(),
  type: z.enum(['maintenance', 'housekeeping', 'concierge', 'room_service', 'transport', 'spa', 'other']),
  title: z.string().min(1),
  description: z.string(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']),
  status: z.enum(['pending', 'acknowledged', 'in_progress', 'completed', 'cancelled']),
  reservationId: z.string().optional(),
  roomId: z.string().optional(),
  guestId: z.string().optional(),
  assignedTo: z.string().optional(),
  preferredTime: z.date().optional(),
  contactMethod: z.enum(['phone', 'text', 'email', 'app', 'in_person']),
  responseTime: z.date().optional(),
  completedAt: z.date().optional(),
  guestRating: z.number().min(1).max(5).optional(),
  guestFeedback: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const CreateServiceRequestSchema = ServiceRequestSchema.omit({
  id: true,
  responseTime: true,
  completedAt: true,
  guestRating: true,
  guestFeedback: true,
  createdAt: true,
  updatedAt: true
});

// Form validation schemas
export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
});

export const BookingSearchSchema = z.object({
  propertyType: z.enum(['hotel', 'villa', 'apartment', 'resort', 'hostel']).optional(),
  checkIn: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid check-in date'
  }),
  checkOut: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid check-out date'
  }),
  adults: z.number().min(1, 'At least 1 adult required'),
  children: z.number().min(0),
  rooms: z.number().min(1, 'At least 1 room required'),
  location: z.string().optional()
}).refine(
  (data) => new Date(data.checkOut) > new Date(data.checkIn),
  {
    message: "Check-out date must be after check-in date",
    path: ["checkOut"]
  }
);

export const ContactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters')
});

// Export type inference helpers
export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;
export type Property = z.infer<typeof PropertySchema>;
export type CreateProperty = z.infer<typeof CreatePropertySchema>;
export type Room = z.infer<typeof RoomSchema>;
export type CreateRoom = z.infer<typeof CreateRoomSchema>;
export type Reservation = z.infer<typeof ReservationSchema>;
export type CreateReservation = z.infer<typeof CreateReservationSchema>;
export type Guest = z.infer<typeof GuestSchema>;
export type CreateGuest = z.infer<typeof CreateGuestSchema>;
export type Task = z.infer<typeof TaskSchema>;
export type CreateTask = z.infer<typeof CreateTaskSchema>;
export type ServiceRequest = z.infer<typeof ServiceRequestSchema>;
export type CreateServiceRequest = z.infer<typeof CreateServiceRequestSchema>;
export type LoginFormData = z.infer<typeof LoginSchema>;
export type BookingSearchData = z.infer<typeof BookingSearchSchema>;
export type ContactFormData = z.infer<typeof ContactFormSchema>;