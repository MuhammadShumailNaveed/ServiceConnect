export type UserRole = 'customer' | 'provider' | 'admin'

export type UserStatus =
  | 'pending'
  | 'active'
  | 'suspended'
  | 'rejected'

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phoneNumber?: string
  role: UserRole
  status: UserStatus
  lastLoginAt?: string
  emailVerifiedAt?: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface AuthResponse {
  user: User
  tokens: AuthTokens
}