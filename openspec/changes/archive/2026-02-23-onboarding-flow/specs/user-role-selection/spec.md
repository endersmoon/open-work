## ADDED Requirements

### Requirement: Role selection screen is shown after signup
The system SHALL display a full-screen role-selection page at `/onboarding/role` immediately after a new user signs up. The page SHALL present exactly two options: "I'm a Freelancer" and "I'm Hiring".

#### Scenario: New user sees role selection after signup
- **WHEN** a user completes signup for the first time
- **THEN** the system redirects to `/onboarding/role` before showing any other page

#### Scenario: Role options are clearly presented
- **WHEN** the user is on `/onboarding/role`
- **THEN** two distinct cards are displayed — one for Freelancer and one for Job Poster — each with a title, short description, and a selection affordance

### Requirement: Role selection sets user role and routes to the correct wizard
The system SHALL persist the selected role to localStorage under `onboarding:role` and navigate the user to the appropriate onboarding wizard upon selection.

#### Scenario: Freelancer role selected
- **WHEN** the user clicks "I'm a Freelancer"
- **THEN** `onboarding:role` is set to `"freelancer"` and the user is navigated to `/onboarding/freelancer/headline`

#### Scenario: Job poster role selected
- **WHEN** the user clicks "I'm Hiring"
- **THEN** `onboarding:role` is set to `"job-poster"` and the user is navigated to `/onboarding/job-poster/company`

### Requirement: Role selection is skipped for returning users
The system SHALL bypass `/onboarding/role` and redirect returning users directly to the appropriate wizard or dashboard based on their stored role and onboarding state.

#### Scenario: User with stored role visits role selection page
- **WHEN** a user with `onboarding:role` already set in localStorage navigates to `/onboarding/role`
- **THEN** the system redirects them to the first incomplete step of their wizard, or to the dashboard if onboarding is complete

#### Scenario: User with completed onboarding visits role selection page
- **WHEN** a user who has completed onboarding navigates to `/onboarding/role`
- **THEN** the system redirects them to `/dashboard`

### Requirement: Role selection page is inaccessible without authentication
The system SHALL redirect unauthenticated users away from `/onboarding/role` to the login page.

#### Scenario: Unauthenticated user visits role selection
- **WHEN** an unauthenticated user navigates to `/onboarding/role`
- **THEN** the system redirects to `/login`
