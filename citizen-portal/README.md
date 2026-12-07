# AEGIS Citizen Portal

React + TypeScript + Vite web application for submitting emergency requests, recording voice descriptions, tracking assigned ambulances on an interactive Leaflet map, and exporting hospital admission reports as PDFs.

## Key Pages & Components
- `src/pages/Home.tsx` — Emergency intake landing view
- `src/pages/EmergencyRequest.tsx` — Text/location emergency submission flow
- `src/pages/CallEmergency.tsx` — Voice-assisted emergency reporting
- `src/pages/RequestStatus.tsx` — Live agent pipeline trace and status view
- `src/pages/AmbulanceTracking.tsx` — Real-time Leaflet map for incident, ambulance, and hospital coordinates
- `src/components/HospitalReportPDF.tsx` — One-click hospital admission brief PDF generator

## Scripts
```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Type-check and build production bundle
npm run lint     # Run oxlint checks
```
