# Geo Data Dashboard

A React-based dashboard to visualize spatial + tabular project data using a high-performance data table and an interactive map. Table and map interactions are synchronized for easy exploration of geo-referenced data.

## Tech Stack

- React (Vite)
- MUI DataGrid
- Leaflet (react-leaflet)
- Local state with React Hooks

## Features

- Paginated data table with sorting and client-side filtering
- Interactive map with markers plotted using latitude/longitude
- Table ↔ Map synchronization
  - Clicking a table row highlights the corresponding marker
  - Clicking a marker highlights the corresponding table row
- Handles 5,000+ rows smoothly using virtualized rendering

## Key Decisions

- Used MUI DataGrid for the table to handle 5,000+ rows efficiently via built-in virtualization.
- Chose Leaflet for map integration due to its lightweight setup and ease of plotting markers from lat/long data.
- Used local React state (no Redux) with a lifted `selectedId` in the dashboard to synchronize table and map interactions.
- Placed the map below the table for a stable, responsive layout and reliable Leaflet rendering within the UI layout.
- Implemented a mock paginated API layer to simulate real-world backend data fetching.

## Performance

- Virtualized table rendering for large datasets
- Memoized filtering to avoid unnecessary re-computation
- Paginated mock API to simulate real backend behavior

## Mock Data

A local mock dataset (5,000 records) is generated to simulate spatial + tabular project data since no backend API was provided.

## Time Spent

~6–8 hours

## Run Locally

```bash
npm install
npm run dev
```
