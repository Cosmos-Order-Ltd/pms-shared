// Core domain types shared across all PMS applications

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  permissions: Permission[];
  isActive: boolean;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'admin' | 'manager' | 'staff' | 'guest';

export type Permission =
  | 'users:read'
  | 'users:write'
  | 'properties:read'
  | 'properties:write'
  | 'reservations:read'
  | 'reservations:write'
  | 'billing:read'
  | 'billing:write'
  | 'reports:read'
  | 'system:admin';

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  address: Address;
  description: string;
  amenities: string[];
  images: string[];
  rooms: Room[];
  contact: PropertyContact;
  settings: PropertySettings;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type PropertyType = 'hotel' | 'villa' | 'apartment' | 'resort' | 'hostel' | 'bed_breakfast';

export interface Room {
  id: string;
  propertyId: string;
  number: string;
  type: RoomType;
  capacity: number;
  bedConfiguration: BedConfiguration;
  amenities: string[];
  baseRate: number;
  status: RoomStatus;
  floor?: number;
  size: number; // in square meters
  images: string[];
  isActive: boolean;
}

export type RoomType = 'standard' | 'deluxe' | 'suite' | 'villa' | 'studio' | 'apartment';
export type RoomStatus = 'available' | 'occupied' | 'maintenance' | 'out_of_order' | 'cleaning';

export interface BedConfiguration {
  king?: number;
  queen?: number;
  double?: number;
  single?: number;
  sofa?: number;
}

export interface Reservation {
  id: string;
  confirmationCode: string;
  propertyId: string;
  roomId: string;
  guestId: string;
  guest: Guest;
  checkIn: Date;
  checkOut: Date;
  nights: number;
  adults: number;
  children: number;
  status: ReservationStatus;
  totalAmount: number;
  currency: Currency;
  paymentStatus: PaymentStatus;
  specialRequests?: string;
  source: BookingSource;
  createdAt: Date;
  updatedAt: Date;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled' | 'no_show';
export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'refunded' | 'failed';
export type BookingSource = 'direct' | 'booking_com' | 'airbnb' | 'expedia' | 'phone' | 'walk_in';

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality?: string;
  dateOfBirth?: Date;
  address?: Address;
  preferences: GuestPreferences;
  loyaltyLevel: LoyaltyLevel;
  totalStays: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface GuestPreferences {
  roomType?: RoomType;
  floor?: 'low' | 'high';
  bedType?: 'king' | 'queen' | 'twin';
  smokingAllowed: boolean;
  dietaryRestrictions?: string[];
  specialRequests?: string[];
}

export type LoyaltyLevel = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface Address {
  street: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface PropertyContact {
  phone: string;
  email: string;
  website?: string;
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
}

export interface PropertySettings {
  currency: Currency;
  timezone: string;
  language: string;
  checkInTime: string;
  checkOutTime: string;
  cancellationPolicy: string;
  taxRate: number;
  serviceFeeRate: number;
  allowPets: boolean;
  minimumAge: number;
}

export type Currency = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CAD' | 'AUD';

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  assignedTo?: string;
  propertyId?: string;
  roomId?: string;
  reservationId?: string;
  dueDate?: Date;
  completedAt?: Date;
  estimatedDuration: number; // in minutes
  actualDuration?: number; // in minutes
  notes?: string;
  attachments?: string[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export type TaskType = 'maintenance' | 'housekeeping' | 'guest_service' | 'administrative' | 'inspection';
export type TaskPriority = 'low' | 'normal' | 'high' | 'urgent';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface ServiceRequest {
  id: string;
  type: ServiceRequestType;
  title: string;
  description: string;
  priority: TaskPriority;
  status: ServiceRequestStatus;
  reservationId?: string;
  roomId?: string;
  guestId?: string;
  assignedTo?: string;
  preferredTime?: Date;
  contactMethod: ContactMethod;
  responseTime?: Date;
  completedAt?: Date;
  guestRating?: number;
  guestFeedback?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ServiceRequestType = 'maintenance' | 'housekeeping' | 'concierge' | 'room_service' | 'transport' | 'spa' | 'other';
export type ServiceRequestStatus = 'pending' | 'acknowledged' | 'in_progress' | 'completed' | 'cancelled';
export type ContactMethod = 'phone' | 'text' | 'email' | 'app' | 'in_person';

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  description: string;
  services: string[];
  location: Address;
  contact: VendorContact;
  rating: number;
  reviewCount: number;
  verified: boolean;
  priceRange: PriceRange;
  availability: VendorAvailability;
  responseTime: string;
  certifications?: string[];
  insurance?: InsuranceInfo;
  paymentTerms: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type VendorCategory = 'maintenance' | 'cleaning' | 'supplies' | 'renovation' | 'catering' | 'transport' | 'technology' | 'security';
export type PriceRange = 'budget' | 'mid' | 'premium';
export type VendorAvailability = 'available' | 'busy' | 'unavailable';

export interface VendorContact {
  phone: string;
  email: string;
  website?: string;
  emergencyContact?: string;
}

export interface InsuranceInfo {
  provider: string;
  policyNumber: string;
  coverage: number;
  expiryDate: Date;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// UI Component props
export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends ComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps extends ComponentProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  label?: string;
  onChange?: (value: string) => void;
}

export interface SelectProps extends ComponentProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  label?: string;
  onChange?: (value: string) => void;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

// Event types
export interface PMSEvent {
  id: string;
  type: EventType;
  timestamp: Date;
  userId?: string;
  propertyId?: string;
  reservationId?: string;
  data: Record<string, any>;
}

export type EventType =
  | 'reservation_created'
  | 'reservation_modified'
  | 'reservation_cancelled'
  | 'guest_checked_in'
  | 'guest_checked_out'
  | 'room_status_changed'
  | 'task_created'
  | 'task_completed'
  | 'service_request_created'
  | 'payment_processed'
  | 'user_login'
  | 'system_error';