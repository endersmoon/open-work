## Why

New users land on the platform without context about who they are or what they need — there's no guided path to get them to their first meaningful action (applying to a job or posting one). A role-specific onboarding wizard, inspired by Upwork and Contra, reduces drop-off and ensures users arrive with a complete, usable profile.

## What Changes

- Add a role-selection screen after signup (freelancer vs. job poster)
- Add a multi-step onboarding wizard for freelancers (profile, skills, rate, availability, portfolio)
- Add a multi-step onboarding wizard for job posters (company info, project type, budget, first job post)
- Gate the main dashboard behind onboarding completion, with a skip/resume option
- Show onboarding progress via a step indicator (Contra-style minimal stepper)
- Store onboarding state so users can resume mid-flow across sessions

## Capabilities

### New Capabilities

- `user-role-selection`: Initial screen after signup where the user chooses to join as a freelancer or a job poster. Sets the `role` field on the user profile and routes to the correct onboarding flow.
- `freelancer-onboarding`: Multi-step wizard for freelancers. Steps modeled on Upwork + Contra:
  1. Professional headline & location
  2. Skills (tag-based selection, categorized)
  3. Experience level (entry / intermediate / expert)
  4. Hourly rate with a suggested range
  5. Bio / overview (with character count)
  6. Portfolio samples (links or file uploads)
  7. Availability (hours/week)
  8. Profile photo
- `job-poster-onboarding`: Multi-step wizard for job posters. Steps:
  1. Company name, size, and industry
  2. What they're working on (project description)
  3. Type of engagement (one-time project vs. ongoing)
  4. Skills needed (same tag system as freelancer side)
  5. Budget range (fixed or hourly)
  6. Timeline / start date
  7. Optionally post the first job directly from the final step

### Modified Capabilities

_(none — no existing specs)_

## Impact

- **New pages/routes**: `/onboarding/role`, `/onboarding/freelancer/[step]`, `/onboarding/job-poster/[step]`
- **New components**: `StepIndicator`, `SkillTagSelector`, `RateInput`, `PortfolioUploader`, `OnboardingLayout`
- **State**: Onboarding progress persisted (localStorage or server-side user record)
- **Routing**: Middleware or layout guard to redirect incomplete profiles to onboarding
- **No external dependencies added** — uses existing shadcn/ui components, Tailwind, Lucide icons
