# **App Name**: RADAR (Rapid AI Damage Assessment & Response)

## Core Features:

- Landing Page & Navigation: Displays application overview, logo, tagline, and provides main navigation links to other sections (Home, Upload Data, Dashboard, Reports, About).
- Data Upload & AI Damage Assessment: Users can upload satellite or citizen photos. The system automatically reads location metadata (GPS or manual input) and processes images using a lightweight, CPU-only AI model tool for damage classification into 'No Damage', 'Minor', 'Major', or 'Destroyed'.
- Interactive Damage Dashboard: Visualizes damage analysis results on an interactive OpenStreetMap. Displays color-coded markers for different damage levels and provides summary statistics, including building counts per category and affected locations.
- Automated Report Generation: Generates and exports comprehensive damage reports in PDF or CSV format, containing location summaries, damage levels, affected building counts, and assistance recommendations for inter-agency coordination.
- About RADAR: Provides information about the project background, development team, utilized datasets (xBD, OSM), and technical constraints (lightweight model, CPU-only, offline capabilities, data sovereignty).

## Style Guidelines:

- Primary color: A reliable and authoritative medium blue, for trustworthiness and clarity (#3C73DD).
- Background color: A subtle, desaturated light blue-gray, providing a clean and professional base (#F0F2F4).
- Accent color: A deep, rich indigo that provides a sophisticated contrast to the primary blue, highlighting interactive elements (#4040BF).
- Body and headline font: 'Inter' (sans-serif) for its modern, clear, and objective appearance, ensuring readability in various contexts, suitable for official government portal styling.
- Use clear, functional line-based icons that convey information efficiently, particularly for map markers (color-coded for damage levels, locations) and main navigation elements, aligning with official government aesthetics and practical field use.
- Clean, uncluttered layout prioritizing content readability and ease of navigation. Feature a prominent, persistent navigation bar and a central, interactive map interface on the dashboard. Optimized for responsive behavior across devices for effective field deployment without internet.
- Subtle and purposeful animations for map interactions (e.g., marker pop-ups, layer toggles) and transitions between dashboard views to enhance user experience without hindering performance, especially crucial for offline and CPU-only operation.