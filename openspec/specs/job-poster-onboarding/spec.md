## ADDED Requirements

### Requirement: Job poster wizard presents steps in a fixed sequence
The system SHALL route job posters through exactly 7 ordered steps via URL segments: `company` → `project` → `engagement` → `skills` → `budget` → `timeline` → `post`. Each step MUST be a distinct route under `/onboarding/job-poster/[step]`.

#### Scenario: First step is shown after role selection
- **WHEN** the user selects "I'm Hiring" on the role screen
- **THEN** they are navigated to `/onboarding/job-poster/company`

#### Scenario: Navigating to a future step directly is blocked
- **WHEN** a user attempts to navigate directly to a step they have not yet reached
- **THEN** the system redirects them to their current step

#### Scenario: Navigating back to a completed step is allowed
- **WHEN** a user navigates back to a previously completed step
- **THEN** the step displays with previously entered data pre-filled

### Requirement: Step indicator shows progress throughout the wizard
The system SHALL display a numbered pill step indicator at the top of every wizard step showing total steps (7) and current position. Completed steps SHALL be visually differentiated from the current and upcoming steps.

#### Scenario: Step indicator reflects current position
- **WHEN** the user is on step 4 (`skills`)
- **THEN** step indicators 1–3 appear as completed, step 4 as active, and steps 5–7 as upcoming

### Requirement: Company step collects organization details
The system SHALL present fields on the `company` step for: company name (required, max 100 chars), company size (required, select: 1–10, 11–50, 51–200, 201–1000, 1000+), and industry (required, select from a predefined list).

#### Scenario: Valid company details submitted
- **WHEN** the user fills in all required fields and clicks "Continue"
- **THEN** the data is saved to `onboarding:job-poster` in localStorage and the user advances to `/onboarding/job-poster/project`

#### Scenario: Missing required field blocks continuation
- **WHEN** the user leaves any required field empty and clicks "Continue"
- **THEN** inline validation errors are shown on the empty fields and navigation is prevented

### Requirement: Project step captures what the company is building or hiring for
The system SHALL present a textarea on the `project` step for a free-text project description (required, min 20 characters, max 2000 characters) and a job title field (required, max 100 chars) representing the role they need to fill.

#### Scenario: Valid project description submitted
- **WHEN** the user enters a title and description meeting character requirements and clicks "Continue"
- **THEN** data is saved and the user advances to `/onboarding/job-poster/engagement`

#### Scenario: Description below minimum length blocked
- **WHEN** the user enters fewer than 20 characters and clicks "Continue"
- **THEN** an inline error is shown and navigation is prevented

### Requirement: Engagement step captures project type and duration
The system SHALL present two mutually exclusive options on the `engagement` step: "One-time project" and "Ongoing / recurring work". Selection is required. A secondary field for estimated duration SHALL appear conditionally: for one-time projects, a text input ("e.g. 2 weeks"); for ongoing, a start date picker.

#### Scenario: User selects one-time project
- **WHEN** the user selects "One-time project"
- **THEN** a duration text input appears asking for estimated project length

#### Scenario: User selects ongoing engagement
- **WHEN** the user selects "Ongoing / recurring work"
- **THEN** a start date picker appears

#### Scenario: No engagement type selected blocks continuation
- **WHEN** the user clicks "Continue" without selecting an engagement type
- **THEN** an inline error is shown

### Requirement: Skills step allows tag-based multi-select from categorized skill groups
The system SHALL present the shared `SkillTagSelector` component on the `skills` step representing skills they need in a hire. The user MUST select at least 1 and at most 15 skills.

#### Scenario: User searches and selects a required skill
- **WHEN** the user types a skill name in the search field
- **THEN** matching skills are highlighted and selectable

#### Scenario: Minimum skill selection enforced
- **WHEN** the user clicks "Continue" with zero skills selected
- **THEN** an inline error is shown and navigation is prevented

#### Scenario: Maximum skill selection enforced
- **WHEN** the user has 15 skills selected and attempts to select a 16th
- **THEN** the 16th selection is ignored and a hint indicates the cap

### Requirement: Budget step captures compensation type and amount
The system SHALL present two mutually exclusive compensation modes on the `budget` step: "Hourly rate" and "Fixed price". Selection is required. A corresponding input SHALL appear: for hourly, a numeric range (min/max USD per hour); for fixed, a total budget amount in USD. This step is optional via a "Not sure yet" skip option.

#### Scenario: User selects hourly rate and enters a range
- **WHEN** the user selects "Hourly rate", enters a min and max, and clicks "Continue"
- **THEN** data is saved and the user advances to `/onboarding/job-poster/timeline`

#### Scenario: User selects fixed price and enters a budget
- **WHEN** the user selects "Fixed price", enters a total amount, and clicks "Continue"
- **THEN** data is saved and the user advances to the timeline step

#### Scenario: User skips budget
- **WHEN** the user clicks "Not sure yet"
- **THEN** no budget data is saved and the user advances

#### Scenario: Invalid budget amount blocked
- **WHEN** the user enters a non-numeric or zero/negative value and clicks "Continue"
- **THEN** an inline error is shown

### Requirement: Timeline step captures desired start date
The system SHALL present a date picker on the `timeline` step for the desired start date. The minimum selectable date MUST be today's date. This step is optional via a "Flexible / no rush" skip option.

#### Scenario: User selects a valid start date
- **WHEN** the user selects a date on or after today and clicks "Continue"
- **THEN** the date is saved and the user advances to `/onboarding/job-poster/post`

#### Scenario: Past date selection is prevented
- **WHEN** the user attempts to select a date before today
- **THEN** the date picker disables past dates and the selection is not accepted

#### Scenario: User skips timeline
- **WHEN** the user clicks "Flexible / no rush"
- **THEN** no date is saved and the user advances

### Requirement: Post step offers to create the first job posting from onboarding data
The system SHALL display a summary review on the `post` step showing all collected onboarding data (job title, skills, budget, timeline). The user SHALL have two options: "Post this job" (primary CTA) and "Save draft & go to dashboard" (secondary).

#### Scenario: User posts the first job
- **WHEN** the user clicks "Post this job"
- **THEN** a job listing is created in localStorage using the collected data, `onboarding:job-poster.complete` is set to `true`, and the user is navigated to `/dashboard`

#### Scenario: User saves draft and goes to dashboard
- **WHEN** the user clicks "Save draft & go to dashboard"
- **THEN** the data is retained in localStorage as a draft, `onboarding:job-poster.complete` is set to `true`, and the user is navigated to `/dashboard`

### Requirement: Onboarding progress persists across sessions
The system SHALL save each step's data to `onboarding:job-poster` in localStorage immediately upon advancing from that step. On returning to the wizard, the user SHALL resume at their last incomplete step with previously entered data pre-filled.

#### Scenario: User returns after closing browser mid-wizard
- **WHEN** a user who completed steps 1–3 closes the browser and returns
- **THEN** they are redirected to step 4 with steps 1–3 data pre-filled

### Requirement: Wizard can be exited and resumed
The system SHALL provide an exit link ("Save & exit") on every step. An incomplete-profile banner SHALL be shown on the dashboard when onboarding is not complete, with a "Finish setup" CTA linking back to the last incomplete step.

#### Scenario: User exits mid-wizard
- **WHEN** the user clicks "Save & exit"
- **THEN** progress is saved and the user is navigated to `/dashboard`

#### Scenario: Incomplete profile banner on dashboard
- **WHEN** a job poster with incomplete onboarding lands on `/dashboard`
- **THEN** a banner prompts them to finish their setup
