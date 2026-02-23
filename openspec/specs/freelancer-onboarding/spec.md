## ADDED Requirements

### Requirement: Freelancer wizard presents steps in a fixed sequence
The system SHALL route freelancers through exactly 8 ordered steps via URL segments: `headline` → `skills` → `experience` → `rate` → `bio` → `portfolio` → `availability` → `photo`. Each step MUST be a distinct route under `/onboarding/freelancer/[step]`.

#### Scenario: First step is shown after role selection
- **WHEN** the user selects "I'm a Freelancer" on the role screen
- **THEN** they are navigated to `/onboarding/freelancer/headline`

#### Scenario: Navigating to a future step directly is blocked
- **WHEN** a user attempts to navigate directly to a step they have not yet reached
- **THEN** the system redirects them to their current step

#### Scenario: Navigating back to a completed step is allowed
- **WHEN** a user navigates back (via browser or back button) to a previously completed step
- **THEN** the step is displayed with the previously entered data pre-filled

### Requirement: Step indicator shows progress throughout the wizard
The system SHALL display a numbered pill step indicator at the top of every wizard step showing total steps (8) and current position. Completed steps SHALL be visually differentiated from the current and upcoming steps.

#### Scenario: Step indicator reflects current position
- **WHEN** the user is on step 3 (`experience`)
- **THEN** step indicators 1 and 2 appear as completed, step 3 as active, and steps 4–8 as upcoming

### Requirement: Headline step collects professional title and location
The system SHALL present a single-field form on the `headline` step for a professional title (required, max 100 characters) and a location field (city/country, required).

#### Scenario: Valid headline and location submitted
- **WHEN** the user enters a non-empty title and location and clicks "Continue"
- **THEN** the data is saved to `onboarding:freelancer` in localStorage and the user advances to `/onboarding/freelancer/skills`

#### Scenario: Empty headline blocked
- **WHEN** the user clicks "Continue" with the headline field empty
- **THEN** an inline validation error is shown and navigation is prevented

### Requirement: Skills step allows tag-based multi-select from categorized skill groups
The system SHALL present the `SkillTagSelector` component on the `skills` step. Skills SHALL be organized into categories (e.g., Design, Engineering, Marketing, Writing). The user MUST select at least 1 and at most 15 skills. A typeahead search input SHALL filter skills in real time.

#### Scenario: User searches and selects a skill
- **WHEN** the user types a skill name in the search field
- **THEN** matching skills are highlighted and can be selected by clicking

#### Scenario: Selected skills appear as removable chips
- **WHEN** the user selects a skill
- **THEN** it appears as a chip below the selector and can be removed by clicking an × on the chip

#### Scenario: Minimum skill selection enforced
- **WHEN** the user clicks "Continue" with zero skills selected
- **THEN** an inline error is shown and navigation is prevented

#### Scenario: Maximum skill selection enforced
- **WHEN** the user has 15 skills selected and attempts to select a 16th
- **THEN** the 16th selection is ignored and a hint indicates the maximum has been reached

### Requirement: Experience step captures self-reported seniority level
The system SHALL present three mutually exclusive options on the `experience` step: "Entry Level", "Intermediate", and "Expert", each with a short description. Selection is required to advance.

#### Scenario: User selects an experience level
- **WHEN** the user clicks one of the three experience options
- **THEN** it is visually selected and the "Continue" button becomes active

#### Scenario: No selection blocks continuation
- **WHEN** the user clicks "Continue" without selecting a level
- **THEN** an error message is shown and navigation is prevented

### Requirement: Rate step captures hourly rate with a suggested range
The system SHALL present a numeric input on the `rate` step for hourly rate in USD. A suggested range SHALL be displayed based on the selected experience level (e.g., Entry: $15–$40, Intermediate: $40–$80, Expert: $80+). This step is optional — the user may skip it.

#### Scenario: User enters a valid rate
- **WHEN** the user enters a positive number and clicks "Continue"
- **THEN** the rate is saved and the user advances to `/onboarding/freelancer/bio`

#### Scenario: User skips the rate step
- **WHEN** the user clicks "Skip for now"
- **THEN** no rate is saved and the user advances to the bio step

#### Scenario: Non-numeric or negative rate blocked
- **WHEN** the user enters a non-numeric or negative value and clicks "Continue"
- **THEN** an inline validation error is shown

### Requirement: Bio step collects a professional overview
The system SHALL present a multiline textarea on the `bio` step for a professional overview. Minimum 50 characters, maximum 5000 characters. A live character counter SHALL be displayed. This step is optional.

#### Scenario: Character counter updates as user types
- **WHEN** the user types in the bio textarea
- **THEN** the character count updates in real time

#### Scenario: Bio below minimum character count blocked
- **WHEN** the user has entered fewer than 50 characters and clicks "Continue"
- **THEN** an inline error indicates the minimum requirement

#### Scenario: User skips bio
- **WHEN** the user clicks "Skip for now" with the textarea empty
- **THEN** no bio is saved and the user advances to the portfolio step

### Requirement: Portfolio step accepts up to 5 work sample URLs
The system SHALL present up to 5 URL input fields on the `portfolio` step. Each URL MUST be a valid `https://` URL if provided. This step is optional — all fields may be left blank.

#### Scenario: Valid portfolio URL saved
- **WHEN** the user enters a valid HTTPS URL and clicks "Continue"
- **THEN** the URL is saved and the user advances to the availability step

#### Scenario: Invalid URL blocked
- **WHEN** the user enters a malformed URL (not starting with `https://`) and clicks "Continue"
- **THEN** the field is highlighted with an error and navigation is prevented

#### Scenario: All fields empty — step skipped
- **WHEN** the user leaves all URL fields empty and clicks "Continue" or "Skip"
- **THEN** no portfolio data is saved and the user advances

### Requirement: Availability step captures weekly hours
The system SHALL present a selection on the `availability` step with predefined options: "Less than 10 hrs/week", "10–20 hrs/week", "20–30 hrs/week", "30+ hrs/week (full time)". Selection is required to advance.

#### Scenario: User selects availability
- **WHEN** the user selects an availability option and clicks "Continue"
- **THEN** the selection is saved and the user advances to `/onboarding/freelancer/photo`

#### Scenario: No selection blocks continuation
- **WHEN** the user clicks "Continue" without selecting an option
- **THEN** an inline error is shown

### Requirement: Photo step allows profile picture upload or skip
The system SHALL present an image upload area on the `photo` step. The user MAY upload a JPEG or PNG image up to 5MB. This step is optional and displays a "Skip for now" option. On completion or skip, the wizard marks onboarding as complete and redirects to the dashboard.

#### Scenario: User uploads a valid image
- **WHEN** the user selects a valid JPEG or PNG under 5MB
- **THEN** a preview is shown and the "Finish" button becomes active

#### Scenario: Oversized image rejected
- **WHEN** the user selects an image over 5MB
- **THEN** an error is shown and the image is not accepted

#### Scenario: User skips photo
- **WHEN** the user clicks "Skip for now"
- **THEN** no photo is saved, `onboarding:freelancer.complete` is set to `true`, and the user is navigated to `/dashboard`

#### Scenario: User completes photo step
- **WHEN** the user clicks "Finish" with a valid image selected
- **THEN** the image reference is saved, `onboarding:freelancer.complete` is set to `true`, and the user is navigated to `/dashboard`

### Requirement: Onboarding progress persists across sessions
The system SHALL save each step's data to `onboarding:freelancer` in localStorage immediately upon advancing from that step. On returning to the wizard, the user SHALL resume at their last incomplete step with previously entered data pre-filled.

#### Scenario: User returns after closing the browser mid-wizard
- **WHEN** a user who completed steps 1–4 closes the browser and returns
- **THEN** they are redirected to step 5 with steps 1–4 data pre-filled

### Requirement: Wizard can be exited and resumed
The system SHALL provide an exit link ("Save & exit") on every step that navigates the user to the dashboard. An incomplete-profile banner SHALL be shown on the dashboard when onboarding is not complete, with a "Complete your profile" CTA linking back to the last incomplete step.

#### Scenario: User exits mid-wizard
- **WHEN** the user clicks "Save & exit" on any step
- **THEN** progress is saved and the user is navigated to `/dashboard`

#### Scenario: Incomplete profile banner shown on dashboard
- **WHEN** a user with incomplete onboarding lands on `/dashboard`
- **THEN** a banner is displayed prompting them to complete their profile
