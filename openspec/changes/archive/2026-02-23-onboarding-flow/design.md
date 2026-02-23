## Context

The platform has no guided onboarding today. After signup, users land on the dashboard with no profile data and no clear next action. The onboarding flow introduces a role-selection screen and two role-specific multi-step wizards (freelancer and job poster) that gate dashboard access until the user completes or explicitly skips.

Stack constraints: Next.js 15 App Router, React 19, Tailwind CSS v4, shadcn/ui (new-york). No state management library is installed. No backend/API exists yet — data must be stored locally until a backend is introduced.

## Goals / Non-Goals

**Goals:**
- Route new users through a role-selection screen immediately after signup
- Collect profile-completing data across 7–8 focused steps per role
- Persist partial onboarding progress so users can resume across sessions
- Provide a skip mechanism that bypasses onboarding with an incomplete-profile banner on the dashboard
- Reuse the same `SkillTagSelector` component across both flows

**Non-Goals:**
- Server-side persistence (no API/backend yet — localStorage only for now)
- Email verification or social auth integration
- Profile editing post-onboarding (separate capability)
- File upload to cloud storage (portfolio links only, no blob upload)

## Decisions

### 1. URL-based step routing vs. client-side step state

**Decision**: URL-based steps using `/onboarding/freelancer/[step]` and `/onboarding/job-poster/[step]`.

**Rationale**: URL routing gives free browser back/forward navigation, allows deep linking to a specific step, and works without a global state manager. Step names (`headline`, `skills`, `rate`, etc.) are more readable and stable than numeric indices.

**Alternative considered**: A single page with step managed via React state. Rejected because it breaks browser back navigation and loses progress on page refresh.

### 2. State persistence strategy

**Decision**: `localStorage` with a well-typed key per role (`onboarding:freelancer` and `onboarding:job-poster`). A custom hook `useOnboardingState(role)` reads/writes this store and exposes `{ data, update, markComplete, skip }`.

**Rationale**: No backend exists. localStorage is synchronous, zero-latency, and sufficient for the current scope. When a backend lands, the hook's internals can be swapped for API calls without changing component code.

**Alternative considered**: React Context + sessionStorage. Rejected because sessionStorage is wiped on tab close — users lose progress.

**Risk**: localStorage can be cleared by the browser or user. Mitigation: treat onboarding as re-entrant — if state is missing, restart from step 1 rather than erroring.

### 3. Routing guard implementation

**Decision**: A Next.js middleware (`middleware.ts`) checks for a `onboarding_complete` cookie and redirects unauthenticated or incomplete users to `/onboarding/role`. The cookie is set client-side when `markComplete()` is called.

**Rationale**: Middleware runs before the page renders, preventing flash of dashboard content. Cookie is readable server-side (future-proof for SSR).

**Alternative considered**: Layout-level redirect using `useEffect`. Rejected because it causes a visible flash of dashboard content before redirect.

### 4. Onboarding layout separation

**Decision**: Onboarding pages use a dedicated `app/onboarding/layout.tsx` that renders a minimal chrome (logo + step indicator + exit link). The main `app/layout.tsx` with navigation/sidebar is not inherited inside `/onboarding/`.

**Rationale**: Contra and Upwork both use a distraction-free onboarding shell. Sharing the main layout would surface navigation that users should not interact with mid-onboarding.

### 5. Step indicator design

**Decision**: Minimal numbered pill stepper (Contra-style) — a horizontal row of numbered circles, filled for completed steps, outlined for upcoming. No labels to keep it compact.

**Rationale**: Labeled steppers (Upwork-style) take more horizontal space and require truncation on mobile. Numbered pills are universally understood and scale to 8 steps cleanly.

### 6. Shared SkillTagSelector

**Decision**: A single `components/onboarding/SkillTagSelector.tsx` component used in both flows. Skills are organized into category groups (Design, Engineering, Marketing, etc.) with typeahead search and tag-chip selection.

**Rationale**: Both freelancers (skills they offer) and job posters (skills they need) use the same taxonomy. A single source of truth avoids drift.

## Risks / Trade-offs

- **localStorage size limit** (~5MB) → Onboarding data is small (strings + arrays), not a practical concern. Portfolio items are links only, no blobs.
- **Cookie-based guard can be bypassed** → Acceptable for now; the dashboard gracefully handles missing profile data and shows an incomplete-profile banner.
- **No server validation** → Form validation is client-side only. Invalid data can persist in localStorage. Mitigation: Zod schemas validate on read in the hook before exposing data to components.
- **Role can only be set once** → Switching role requires clearing localStorage and restarting. Acceptable for v1; a "change role" settings flow is out of scope.
- **No loading state between steps** → Step transitions are client-side router pushes, effectively instant. No skeleton needed.

## Migration Plan

1. Add `middleware.ts` with onboarding guard (behind `NEXT_PUBLIC_ONBOARDING_ENABLED` flag, off by default during development)
2. Build shared components (`OnboardingLayout`, `StepIndicator`, `SkillTagSelector`, `useOnboardingState`)
3. Build `user-role-selection` page
4. Build freelancer wizard steps one at a time, integrating with shared hook
5. Build job-poster wizard steps
6. Enable the middleware flag — onboarding is live
7. Rollback: disable the flag; users skip straight to dashboard

## Open Questions

- Should skipping onboarding show a persistent banner on the dashboard prompting completion, or a dismissible toast?
- Are skill categories predefined (hardcoded list) or configurable? For v1, assume hardcoded.
- What is the minimum required set of fields before a freelancer profile is considered "complete enough" to skip the remaining steps?
