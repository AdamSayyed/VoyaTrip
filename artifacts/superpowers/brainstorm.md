# Brainstorm: Admin View for Survey Requests

## Goal
Create an admin dashboard page to view all survey submissions in the MongoDB `requests` collection.

## Constraints
- Must match the "Refined Stealth Luxury" aesthetic
- Served from the same Express backend at `/admin`
- Data fetched via `GET /api/requests`

## Known context
- Express + Mongoose backend already running
- `Request` model has: firstName, lastName, email, phone, q1–q7, homeCity, dreamDestination, lovedPlaces, submittedAt

## Risks
- Unprotected `/admin` route exposes all submissions publicly
- Fetching all docs at once can be slow at scale

## Options (2–4)
1. **Simple Table View**: No auth, just a styled table page
2. **Password-Protected Admin**: Simple password gate checked against an env variable
3. **Full Admin Panel**: React-based with search/filter/pagination (overkill)

## Recommendation
**Option 2: Password-Protected Table View.** Prompt for a password, validate server-side, render a premium styled table of all submissions matching the quiz aesthetic.

## Acceptance criteria
- `/admin` prompts for a password
- Correct password shows styled table of submissions
- Wrong password shows error, no data exposed
- Table includes: Name, Email, Phone, Key Traits, Location, Date
- Matches existing design system
