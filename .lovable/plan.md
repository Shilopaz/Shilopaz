Footer Redesign

## Goal
Redesign the footer to replace the current heading with "Want to hear more?", add contact information buttons (LinkedIn, Gmail, phone), and remove location and availability details.

## Current State
The footer is a two-column layout:
- Left: "Let's build something" label + "Got a product that needs to convert?" heading + description + email + LinkedIn buttons
- Right: "Tel Aviv · Remote", "Available Q1 2026", and copyright

## Changes

### 1. Update left column
- Keep "Let's build something" as the eyebrow label
- Replace heading with: "Want to hear more?"
- Keep the description paragraph (minor copy tweak if needed)
- Replace the current two buttons (email + LinkedIn text buttons) with a row of icon/contact buttons:
  - LinkedIn icon button → https://www.linkedin.com/in/shilopaz/
  - Gmail icon button → mailto:Shilopaz5@gmail.com
  - Phone icon button → tel:0542172796 (on desktop, expose the number as text next to the icon)

### 2. Update right column
- Remove "Tel Aviv · Remote"
- Remove "Available Q1 2026"
- Keep copyright: "© 2026 Shilo Paz"

### 3. Styling
- Match the existing dark theme
- Use the design system tokens (foreground, background, muted-foreground, border)
- Buttons should be subtle icon buttons with labels where appropriate
- Ensure mobile responsiveness: stack or wrap buttons on small screens