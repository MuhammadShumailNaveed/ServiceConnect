Here is the **copy-paste-ready README content**:

````markdown
# ServiceConnect Mobile App

ServiceConnect is a React Native mobile application that connects customers with service providers. Customers can browse services, discover providers, create and manage bookings, submit reviews, manage their profile and addresses, and receive notifications.

The application is built using React Native and TypeScript and communicates with a Rails REST API backend.

---

## Features

### Authentication

- Customer registration
- Customer login
- Logout
- Access token authentication
- Refresh token handling
- Current user retrieval
- Forgot password
- Reset password

### Home

- Service categories
- Recommended providers
- Recent bookings
- Provider information
- Booking information

### Provider Discovery

Customers can discover service providers and view information such as:

- Provider/business name
- Service category
- Rating
- Review count
- Hourly rate
- Verification status
- Distance

### Bookings

Customers can:

- Create bookings
- View bookings
- View booking details
- Filter bookings
- Accept bookings
- Reject bookings
- Confirm bookings
- Start bookings
- Complete bookings
- Cancel bookings
- Submit reviews

Supported booking statuses:

- `pending`
- `accepted`
- `rejected`
- `confirmed`
- `in_progress`
- `completed`
- `cancelled`

### Profile

- View customer information
- Manage account information
- Manage saved addresses

### Notifications

The application provides notification functionality to keep customers informed about relevant activity.

---

# Technology Stack

## Frontend

- React Native
- TypeScript
- React Navigation
- Axios
- Redux Toolkit
- RTK Query

## Backend

- Ruby on Rails
- REST API
- JSON

## Development Tools

- Node.js
- npm / Yarn
- Android Studio
- Android Emulator
- Xcode
- CocoaPods
- React Native DevTools
- Git

---

# Project Architecture

The project follows a layered architecture that separates UI, application logic, API communication, and backend communication.

```text
Screen
   |
   v
Repository / RTK Query
   |
   v
API Layer
   |
   v
Axios API Client
   |
   v
Rails Backend
````

For example:

```text
LoginScreen
    |
    v
authRepository.login()
    |
    v
authApi.login()
    |
    v
apiClient
    |
    v
Rails API
```

This structure keeps UI components independent from the underlying API implementation and makes the application easier to maintain and test.

---

# Project Structure

```text
src/
│
├── api/
│   ├── baseApi.ts
│   ├── client.ts
│   └── endpoints/
│       ├── authApi.ts
│       ├── bookingApi.ts
│       └── homeApi.ts
│
├── components/
│   └── reusable components
│
├── config/
│   └── api.ts
│
├── navigation/
│   ├── AuthNavigator.tsx
│   ├── AppNavigator.tsx
│   └── types.ts
│
├── screens/
│   ├── Login/
│   ├── Register/
│   ├── ForgotPassword/
│   ├── ResetPassword/
│   ├── Home/
│   ├── Bookings/
│   ├── BookingDetails/
│   ├── Profile/
│   ├── Addresses/
│   └── ...
│
├── services/
│   ├── authRepositories.ts
│   ├── token.ts
│   └── ...
│
├── themes/
│   ├── colors.ts
│   ├── spacing.ts
│   └── typography.ts
│
├── types/
│   ├── auth.ts
│   ├── home.ts
│   └── bookings.ts
│
├── utils/
│   └── ...
│
└── validation/
    ├── loginSchema.ts
    └── registerSchema.ts
```

---

# Getting Started

## Prerequisites

Before running the project, make sure the following are installed:

* Node.js
* npm or Yarn
* Android Studio for Android development
* Android SDK
* Android Emulator or physical Android device
* Xcode for iOS development
* CocoaPods for iOS dependencies

Verify Node.js:

```bash
node --version
```

Verify npm:

```bash
npm --version
```

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project:

```bash
cd ServiceConnectApp
```

Install dependencies:

```bash
npm install
```

or:

```bash
yarn install
```

---

# Environment Configuration

The API configuration is located in:

```text
src/config/api.ts
```

Make sure the API base URL points to the correct backend environment.

The project may use different environments such as:

```text
Development
Staging
Production
```

When running the Rails backend locally with an Android emulator, remember that `localhost` inside the emulator refers to the emulator itself.

For Android Emulator, the development machine can commonly be accessed using:

```text
10.0.2.2
```

---

# Running the Application

## Start Metro

From the project root:

```bash
npm start
```

or:

```bash
yarn start
```

---

## Android

Open another terminal:

```bash
npm run android
```

or:

```bash
yarn android
```

---

## iOS

Install CocoaPods dependencies:

```bash
bundle install
```

Then:

```bash
bundle exec pod install
```

Run the application:

```bash
npm run ios
```

or:

```bash
yarn ios
```

---

# Authentication

Authentication is handled through the authentication API and repository layer.

## Login

Endpoint:

```http
POST /api/v1/auth/login
```

Request:

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

A successful login returns authentication tokens and user information.

The access token is stored and automatically attached to authenticated API requests.

---

# Registration

Endpoint:

```http
POST /api/v1/auth/register
```

The Rails backend expects the registration data inside a `user` wrapper:

```json
{
  "user": {
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone_number": "03001234567",
    "password": "password123",
    "password_confirmation": "password123"
  }
}
```

A successful registration returns HTTP `201 Created`.

---

# Forgot Password

Endpoint:

```http
POST /api/v1/auth/forgot-password
```

Request:

```json
{
  "email": "user@example.com"
}
```

Successful response:

```json
{
  "message": "Password reset token generated",
  "reset_token": "..."
}
```

The frontend should use the actual backend response and should not assume additional response fields.

---

# Reset Password

Endpoint:

```http
POST /api/v1/auth/reset-password
```

Request:

```json
{
  "token": "RESET_TOKEN",
  "password": "newPassword123!",
  "password_confirmation": "newPassword123!"
}
```

Successful response:

```json
{
  "message": "Password reset successfully"
}
```

After successfully resetting the password, the customer can log in using the new password.

---

# API Integration

The application uses Axios for HTTP communication.

The main API client is responsible for:

* Base URL configuration
* Request timeout
* JSON headers
* Authentication headers
* Access token attachment

Authenticated requests include:

```http
Authorization: Bearer ACCESS_TOKEN
```

The access token is automatically attached by the Axios request interceptor when a valid token is available.

---

# API Layer

API functionality is organized into separate endpoint modules.

Examples:

```text
authApi.ts
bookingApi.ts
homeApi.ts
```

This keeps API-specific logic separate from UI components.

---

# Repository Layer

Repositories provide an abstraction between screens and API implementations.

Example:

```text
LoginScreen
     |
     v
authRepository.login()
     |
     v
authApi.login()
     |
     v
apiClient
     |
     v
Rails API
```

This allows screens to focus on user interaction and presentation rather than directly managing HTTP requests.

---

# Home API

The Home section communicates with APIs for:

* Service categories
* Recommended providers
* Recent bookings

Example endpoints:

```http
GET /api/v1/service-categories
GET /api/v1/providers
GET /api/v1/bookings
```

Backend responses are transformed into frontend-specific TypeScript models before being consumed by the UI.

---

# Booking API

The booking system supports the booking lifecycle.

Examples:

```http
GET    /api/v1/bookings
POST   /api/v1/bookings
GET    /api/v1/bookings/:id
PATCH  /api/v1/bookings/:id/accept
PATCH  /api/v1/bookings/:id/reject
PATCH  /api/v1/bookings/:id/confirm
PATCH  /api/v1/bookings/:id/start
PATCH  /api/v1/bookings/:id/complete
PATCH  /api/v1/bookings/:id/cancel
POST   /api/v1/bookings/:id/review
```

The exact API contract should always be verified against the current Rails backend implementation.

---

# Data Mapping

Backend field names and frontend field names may differ.

For example, the backend may return:

```text
first_name
last_name
phone_number
```

while the frontend uses:

```text
firstName
lastName
phoneNumber
```

Mapping functions are used to convert backend responses into frontend models.

This keeps the frontend models consistent and prevents backend-specific naming from spreading throughout the UI.

---

# State Management

The application uses Redux Toolkit and RTK Query for API-related state management.

RTK Query provides:

* API request handling
* Loading states
* Error states
* Caching
* Refetching
* Cache invalidation

For example, after a booking mutation, the relevant booking cache can be invalidated so that the latest booking data is retrieved.

---

# Form Validation

Form validation is implemented before API requests are made.

Validation schemas are located inside:

```text
src/validation/
```

Examples:

```text
loginSchema.ts
registerSchema.ts
```

Registration validation can check:

* Required fields
* Email format
* Phone number
* Password requirements
* Password confirmation

Frontend validation provides immediate feedback to the user.

Backend validation remains the final source of truth.

---

# Navigation

Navigation is separated into authentication and application flows.

```text
Root Navigator
│
├── Auth Navigator
│   ├── Login
│   ├── Register
│   ├── Forgot Password
│   └── Reset Password
│
└── App Navigator
    ├── Home
    ├── Bookings
    ├── Booking Details
    ├── Profile
    ├── Addresses
    └── Notifications
```

Navigation types are maintained separately to provide TypeScript safety and prevent invalid route parameters.

---

# Testing

Testing is an important part of the development process.

The testing strategy focuses on verifying:

* UI behavior
* Form validation
* API interactions
* Navigation
* Loading states
* Error handling
* Successful user flows
* Business logic

Tests should use mocked API responses where appropriate so that frontend behavior can be tested independently from backend availability.

---

# Login Test Cases

Important login scenarios include:

## Successful Login

**Given:**

* Valid email
* Valid password

**When:**

The user submits the login form.

**Then:**

* Login API is called.
* Authentication succeeds.
* User is authenticated.
* User is navigated to the application.

---

## Invalid Credentials

**Given:**

Invalid email or password.

**When:**

The user submits the login form.

**Then:**

* API returns an authentication error.
* An appropriate error message is displayed.
* User remains on the login screen.

---

## Empty Fields

**Given:**

Required login fields are empty.

**When:**

The user attempts to log in.

**Then:**

* Validation error is displayed.
* Login API is not called.

---

# Registration Test Cases

Registration testing should include:

* Successful registration
* Empty required fields
* Invalid email
* Invalid password
* Password confirmation mismatch
* Backend validation error
* API/network failure
* Successful navigation after registration

---

# Forgot Password Test Cases

Test scenarios should include:

* Empty email
* Invalid email
* Successful password reset request
* Backend error
* Network error
* Loading state
* Success message

---

# Reset Password Test Cases

Test scenarios should include:

* Missing reset token
* Invalid reset token
* Invalid password
* Password confirmation mismatch
* Successful password reset
* Backend error
* Loading state
* Successful navigation

---

# Booking Test Cases

Important booking scenarios include:

* Create booking
* View booking
* Filter bookings
* Open booking details
* Accept booking
* Reject booking
* Confirm booking
* Start booking
* Complete booking
* Cancel booking
* Submit review

---

# Mock API Responses

Automated frontend tests should avoid unnecessary dependency on a live backend.

API responses can be mocked to represent the real backend contract.

Example login response:

```json
{
  "message": "Login successful",
  "access_token": "test-access-token",
  "refresh_token": "test-refresh-token",
  "user": {
    "id": 1,
    "first_name": "Test",
    "last_name": "User",
    "email": "test@example.com"
  }
}
```

Mock data should reflect the actual API response structure.

Do not invent fields that are not returned by the backend.

---

# Test Case Documentation

A good test case should contain:

| Field           | Description                   |
| --------------- | ----------------------------- |
| Test Case ID    | Unique identifier             |
| Feature         | Feature being tested          |
| Scenario        | What is being tested          |
| Preconditions   | Required setup                |
| Test Data       | Data used during testing      |
| Test Steps      | Steps performed               |
| Expected Result | Expected application behavior |
| Actual Result   | Actual application behavior   |
| Status          | Pass or Fail                  |

Example:

| Field           | Example                                     |
| --------------- | ------------------------------------------- |
| Test Case ID    | LOGIN-001                                   |
| Feature         | Login                                       |
| Scenario        | Successful login                            |
| Preconditions   | Customer account exists                     |
| Test Data       | Valid email and password                    |
| Test Steps      | Enter credentials and press Login           |
| Expected Result | User is authenticated and navigated to Home |
| Status          | Pass                                        |

---

# Error Handling

The application handles common API states including:

* Loading
* Success
* Validation errors
* Unauthorized requests
* Forbidden requests
* Network errors
* Server errors

During development, detailed errors may be logged for debugging.

The user-facing application should display meaningful messages instead of exposing raw Axios errors.

---

# Debugging

The application can be debugged using:

* React Native DevTools
* Metro logs
* Android Studio Logcat
* Xcode console
* Network logs

When debugging an API issue, check:

```text
Request URL
HTTP method
Request body
Authorization header
Response status
Response body
```

For example:

```text
POST /api/v1/auth/login
Status: 200
```

or:

```text
POST /api/v1/auth/reset-password
Status: 422
```

The response body should also be inspected because it normally provides more information about why a request failed.

---

# Common Issues

## 401 Unauthorized

Check:

* Whether an access token exists
* Whether the token has expired
* Whether the Authorization header is present
* Whether the user is authorized to access the endpoint

---

## 403 Forbidden

Check:

* User authentication
* User role
* Access token
* Backend authorization rules
* Endpoint permissions

---

## 422 Unprocessable Entity

A `422` response generally means that the request reached the backend but failed validation or required parameters were missing.

Check:

* Request body
* Field names
* Required fields
* Data types
* Backend validation response

---

## 503 Service Unavailable

A `503` response generally indicates that the backend or another required service is unavailable.

Check:

* Rails server
* Database
* Backend logs
* API URL
* Network connection
* Development/staging environment

---

## Android Cannot Connect to Local Backend

When running the backend locally, Android Emulator commonly requires:

```text
10.0.2.2
```

instead of:

```text
localhost
```

because `localhost` inside the emulator refers to the emulator itself.

---

# Development Workflow

When implementing a new feature, follow this workflow:

```text
1. Understand the requirement
        ↓
2. Verify the backend API contract
        ↓
3. Define or update TypeScript types
        ↓
4. Implement the API endpoint
        ↓
5. Implement repository/service logic
        ↓
6. Implement the UI
        ↓
7. Connect navigation
        ↓
8. Add validation
        ↓
9. Handle loading/error/success states
        ↓
10. Write test cases
        ↓
11. Run the application
        ↓
12. Perform manual verification
        ↓
13. Review the changes
        ↓
14. Create pull request
```

---

# Code Quality Guidelines

## TypeScript

Use TypeScript interfaces and types wherever possible.

Avoid unnecessary use of:

```typescript
any
```

Prefer strongly typed models.

---

## API Contracts

Always follow the actual backend API contract.

For example, if the backend returns:

```json
{
  "message": "Password reset successfully"
}
```

the frontend should not rely on an assumed field such as:

```json
{
  "success": true
}
```

unless that field actually exists in the backend response.

---

## Reusable Components

Reusable UI components should be created when functionality is shared across multiple screens.

Examples include:

```text
BookingCard
ProviderCard
Button
Input
```

---

## Theme System

Shared theme values should be used instead of repeatedly hardcoding styles.

Examples:

```text
colors
spacing
typography
```

These are available under:

```text
src/themes/
```

---

# Git Workflow

Check the current status:

```bash
git status
```

Review changes:

```bash
git diff
```

Add changes:

```bash
git add .
```

Commit:

```bash
git commit -m "Describe the change"
```

Push:

```bash
git push
```

Use meaningful commit messages.

Examples:

```text
fix login authentication flow
implement reset password screen
add booking cancellation API
add login test cases
fix provider loading state
update registration API payload
```

---

# Pull Request Checklist

Before creating a pull request:

```text
[ ] Application builds successfully
[ ] TypeScript errors are resolved
[ ] No unnecessary console errors
[ ] API endpoints verified
[ ] Loading states handled
[ ] Error states handled
[ ] Navigation verified
[ ] Relevant test cases added
[ ] Existing tests still pass
[ ] UI tested on emulator/device
[ ] No unnecessary files committed
[ ] Code reviewed before submission
```

---

# Testing Philosophy

The goal of testing is not only to verify that the application works under ideal conditions.

Tests should also verify how the application behaves when things go wrong.

Important scenarios include:

```text
Valid input
Invalid input
Missing input
API success
API validation failure
Authentication failure
Network failure
Loading state
Empty state
Navigation behavior
```

This helps ensure that the application is reliable and provides a consistent user experience.

---

# Project Quality Principles

The project follows these principles:

### Separation of Concerns

UI, API communication, validation, data models, and business logic should remain separated.

### Type Safety

TypeScript should be used to identify incorrect data structures and navigation parameters during development.

### Backend Contract Accuracy

Frontend implementation should match the actual backend API contract.

### Reusability

Shared UI and logic should be reused rather than duplicated.

### Testability

Application logic and API interactions should be structured so they can be tested independently.

### Maintainability

Code should be organized so that another developer can understand and modify it without needing to understand the entire application.

---

# Before Working on a New Feature

Before implementing a new feature, check:

1. What does the backend endpoint expect?
2. What does the backend return?
3. What authentication is required?
4. What validation rules exist?
5. What loading state is required?
6. What error states need to be handled?
7. What navigation changes are required?
8. What existing components can be reused?
9. What test cases should be added?

---

# Recommended Feature Implementation Pattern

A typical feature should follow:

```text
Backend API Contract
        ↓
TypeScript Types
        ↓
API Endpoint
        ↓
Repository / RTK Query
        ↓
Screen / Component
        ↓
Validation
        ↓
Navigation
        ↓
Error Handling
        ↓
Tests
        ↓
Manual Verification
```

---

# Release Checklist

Before releasing the application:

```text
[ ] Production API URL verified
[ ] Authentication tested
[ ] Registration tested
[ ] Forgot password tested
[ ] Reset password tested
[ ] Provider discovery tested
[ ] Booking creation tested
[ ] Booking lifecycle tested
[ ] Reviews tested
[ ] Profile tested
[ ] Addresses tested
[ ] Notifications tested
[ ] Automated tests passed
[ ] Manual testing completed
[ ] TypeScript errors resolved
[ ] Production build verified
```

---

# Contributing

When contributing to ServiceConnect:

1. Create a separate branch for your work.
2. Understand the existing architecture before making changes.
3. Follow existing naming conventions.
4. Reuse existing components and theme values.
5. Keep API logic separate from UI logic.
6. Follow the actual backend API contract.
7. Add or update tests for new functionality.
8. Test the affected user flow manually.
9. Resolve TypeScript errors.
10. Review your changes before opening a pull request.

---

# Useful Resources

* React Native documentation
* React Navigation documentation
* Redux Toolkit documentation
* RTK Query documentation
* Axios documentation
* TypeScript documentation

---

# Final Notes

ServiceConnect is an actively developed application, so API contracts, screens, and application functionality may evolve over time.

When implementing or modifying a feature, always verify the current backend contract instead of relying on assumptions.

The most reliable development approach is:

```text
Understand
    ↓
Verify
    ↓
Implement
    ↓
Test
    ↓
Debug
    ↓
Review
    ↓
Release
```

The README should also be updated whenever major architecture, API, environment, testing, or development workflow changes are introduced.

```
```
