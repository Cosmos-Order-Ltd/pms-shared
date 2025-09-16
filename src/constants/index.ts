// Application constants

export const APP_CONFIG = {
  name: 'PMS Platform',
  version: '2.0.0',
  description: 'Property Management System'
} as const;

export const API_CONFIG = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  timeout: 10000,
  retries: 3
} as const;

export const ROUTES = {
  // Admin routes
  ADMIN: {
    DASHBOARD: '/dashboard',
    USERS: '/users',
    PROPERTIES: '/properties',
    RESERVATIONS: '/reservations',
    REPORTS: '/reports',
    SETTINGS: '/settings'
  },
  // Guest routes
  GUEST: {
    HOME: '/',
    SEARCH: '/search',
    BOOKING: '/booking',
    ACCOUNT: '/account',
    RESERVATIONS: '/reservations'
  },
  // Staff routes
  STAFF: {
    DASHBOARD: '/',
    TASKS: '/tasks',
    ROOMS: '/rooms',
    CALENDAR: '/calendar',
    PROFILE: '/profile'
  },
  // Marketplace routes
  MARKETPLACE: {
    PROPERTIES: '/',
    VENDORS: '/vendors',
    LISTING: '/listing'
  }
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  STAFF: 'staff',
  GUEST: 'guest'
} as const;

export const PERMISSIONS = {
  USERS: {
    READ: 'users:read',
    WRITE: 'users:write'
  },
  PROPERTIES: {
    READ: 'properties:read',
    WRITE: 'properties:write'
  },
  RESERVATIONS: {
    READ: 'reservations:read',
    WRITE: 'reservations:write'
  },
  BILLING: {
    READ: 'billing:read',
    WRITE: 'billing:write'
  },
  REPORTS: {
    READ: 'reports:read'
  },
  SYSTEM: {
    ADMIN: 'system:admin'
  }
} as const;

export const PROPERTY_TYPES = {
  HOTEL: 'hotel',
  VILLA: 'villa',
  APARTMENT: 'apartment',
  RESORT: 'resort',
  HOSTEL: 'hostel',
  BED_BREAKFAST: 'bed_breakfast'
} as const;

export const ROOM_TYPES = {
  STANDARD: 'standard',
  DELUXE: 'deluxe',
  SUITE: 'suite',
  VILLA: 'villa',
  STUDIO: 'studio',
  APARTMENT: 'apartment'
} as const;

export const ROOM_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  MAINTENANCE: 'maintenance',
  OUT_OF_ORDER: 'out_of_order',
  CLEANING: 'cleaning'
} as const;

export const RESERVATION_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CHECKED_IN: 'checked_in',
  CHECKED_OUT: 'checked_out',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show'
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PARTIAL: 'partial',
  PAID: 'paid',
  REFUNDED: 'refunded',
  FAILED: 'failed'
} as const;

export const BOOKING_SOURCES = {
  DIRECT: 'direct',
  BOOKING_COM: 'booking_com',
  AIRBNB: 'airbnb',
  EXPEDIA: 'expedia',
  PHONE: 'phone',
  WALK_IN: 'walk_in'
} as const;

export const TASK_TYPES = {
  MAINTENANCE: 'maintenance',
  HOUSEKEEPING: 'housekeeping',
  GUEST_SERVICE: 'guest_service',
  ADMINISTRATIVE: 'administrative',
  INSPECTION: 'inspection'
} as const;

export const TASK_PRIORITIES = {
  LOW: 'low',
  NORMAL: 'normal',
  HIGH: 'high',
  URGENT: 'urgent'
} as const;

export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const;

export const CURRENCIES = {
  USD: 'USD',
  EUR: 'EUR',
  GBP: 'GBP',
  JPY: 'JPY',
  CAD: 'CAD',
  AUD: 'AUD'
} as const;

export const LOCALES = {
  EN_US: 'en-US',
  EN_GB: 'en-GB',
  FR_FR: 'fr-FR',
  DE_DE: 'de-DE',
  ES_ES: 'es-ES',
  IT_IT: 'it-IT',
  EL_GR: 'el-GR'
} as const;

export const DATE_FORMATS = {
  SHORT: 'PP',
  LONG: 'PPP',
  FULL: 'PPPP',
  TIME: 'p',
  DATETIME: 'PPP p'
} as const;

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536
} as const;

export const COLORS = {
  PRIMARY: '#3b82f6',
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  DANGER: '#ef4444',
  INFO: '#06b6d4',
  GRAY: '#6b7280'
} as const;