## 1. Foundation & Infrastructure

- [x] 1.1 Add `NEXT_PUBLIC_ONBOARDING_ENABLED` env var to `.env.local` (default `false`)
- [x] 1.2 Create `middleware.ts` at project root — check `onboarding_complete` cookie; redirect incomplete/unauthenticated users to `/onboarding/role` when flag is enabled
- [x] 1.3 Create `app/onboarding/layout.tsx` — minimal chrome with logo, exit link ("Save & exit"), and a slot for the step indicator; excludes main nav
- [x] 1.4 Create `hooks/useOnboardingState.ts` — typed hook with `{ data, update, markComplete, skip }`, backed by localStorage keys `onboarding:role`, `onboarding:freelancer`, `onboarding:job-poster`; validate on read with Zod
- [x] 1.5 Define Zod schemas for freelancer and job-poster onboarding data shapes in `lib/onboarding-schemas.ts`

## 2. Shared Components

- [x] 2.1 Create `components/onboarding/StepIndicator.tsx` — numbered pill stepper; accepts `total` and `current` props; filled circle for completed, ring for active, muted for upcoming
- [x] 2.2 Create `components/onboarding/SkillTagSelector.tsx` — typeahead search input, grouped category list, chip display for selected skills; props: `selected`, `onChange`, `max=15`; hardcode skill categories and taxonomy in `lib/skills-data.ts`
- [x] 2.3 Create `components/onboarding/OnboardingForm.tsx` — wrapper that provides consistent card layout, "Continue" and optional "Skip for now" buttons, and form submission handling
- [x] 2.4 Create `components/onboarding/RateInput.tsx` — numeric input with USD prefix, optional min/max range hint display based on experience level prop

## 3. Role Selection

- [x] 3.1 Create `app/onboarding/role/page.tsx` — two selectable cards (Freelancer / Hiring); on click: set `onboarding:role`, navigate to first step of matching wizard
- [x] 3.2 Add redirect logic: if `onboarding:role` already set, skip to first incomplete step or `/dashboard` if complete

## 4. Freelancer Wizard

- [x] 4.1 Create `app/onboarding/freelancer/[step]/page.tsx` route and a step-resolver that maps step name to component; redirect unknown steps to current step
- [x] 4.2 Implement `HeadlineStep` — professional title (required, max 100 chars) + location field; validate on submit; save to `onboarding:freelancer`
- [x] 4.3 Implement `SkillsStep` — render `SkillTagSelector`; enforce min 1 / max 15; save selected skills
- [x] 4.4 Implement `ExperienceStep` — three radio-card options (Entry / Intermediate / Expert) with descriptions; required selection
- [x] 4.5 Implement `RateStep` — use `RateInput`; show suggested range from experience level; "Skip for now" allowed
- [x] 4.6 Implement `BioStep` — multiline textarea, min 50 / max 5000 chars, live character counter; "Skip for now" allowed
- [x] 4.7 Implement `PortfolioStep` — up to 5 URL inputs; validate `https://` format if filled; all-empty allowed (skip)
- [x] 4.8 Implement `AvailabilityStep` — four radio-card options (< 10, 10–20, 20–30, 30+ hrs/week); required selection
- [x] 4.9 Implement `PhotoStep` — file input accepting JPEG/PNG ≤ 5MB, shows preview; "Skip for now" option; on finish call `markComplete()`, set `onboarding_complete` cookie, navigate to `/dashboard`
- [x] 4.10 Wire `StepIndicator` into freelancer layout showing current step position (1–8)

## 5. Job Poster Wizard

- [x] 5.1 Create `app/onboarding/job-poster/[step]/page.tsx` route and step-resolver; redirect unknown steps to current step
- [x] 5.2 Implement `CompanyStep` — company name (required), company size select (required), industry select (required); save to `onboarding:job-poster`
- [x] 5.3 Implement `ProjectStep` — job title (required, max 100 chars) + project description textarea (required, min 20 / max 2000 chars)
- [x] 5.4 Implement `EngagementStep` — two radio cards (One-time / Ongoing); conditional secondary field: duration text input for one-time, date picker for ongoing; required selection
- [x] 5.5 Implement `SkillsStep` (job poster) — render shared `SkillTagSelector`; enforce min 1 / max 15
- [x] 5.6 Implement `BudgetStep` — two radio cards (Hourly / Fixed); conditional inputs: min/max range for hourly, single amount for fixed; "Not sure yet" skip option
- [x] 5.7 Implement `TimelineStep` — date picker with minimum date = today; "Flexible / no rush" skip option
- [x] 5.8 Implement `PostStep` — summary review of all collected data; "Post this job" CTA (saves job to localStorage, marks complete) and "Save draft & go to dashboard" secondary action; call `markComplete()`, set cookie, navigate to `/dashboard`
- [x] 5.9 Wire `StepIndicator` into job-poster layout showing current step position (1–7)

## 6. Dashboard Integration

- [x] 6.1 Add incomplete-profile banner to `app/dashboard` (or `app/page.tsx`) — shown when `onboarding_complete` cookie is absent; includes role-appropriate CTA ("Complete your profile" / "Finish setup") linking to last incomplete step
- [x] 6.2 Banner is dismissible (sets a `onboarding_banner_dismissed` key in localStorage); does not reappear after dismissal

## 7. Activation & Cleanup

- [x] 7.1 Set `NEXT_PUBLIC_ONBOARDING_ENABLED=true` in `.env.local` to enable the middleware guard end-to-end
- [x] 7.2 Smoke-test both flows: role selection → all steps → dashboard with complete flag set
- [x] 7.3 Smoke-test resume: partially complete flow → close browser → reopen → land on correct step with pre-filled data
- [x] 7.4 Smoke-test skip: "Save & exit" mid-wizard → dashboard banner shown → CTA resumes at correct step
