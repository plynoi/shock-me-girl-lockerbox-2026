# BNK48 Locker Box Schedule - Project Context

This directory contains a lightweight, interactive web application designed to display and filter the BNK48 Locker Box schedule. The project is built with a focus on high performance and clean separation of concerns.

## 🏗️ Project Overview

- **Purpose**: Provides a searchable, filterable, and sortable table for BNK48 event schedules.
- **Architecture**: A pure frontend "Single Page Application" (SPA) style setup with externalized data.
- **Technologies**: Vanilla HTML5, CSS3, and modern JavaScript (ES6+).

## 🛠️ Key Components

- **`index.html`**: The structural skeleton. It contains the filter UI and a table with headers that support `data-sort` attributes.
- **`css/styles.css`**: Contains all visual presentation logic, including responsive design, activity-specific color coding, and table sorting indicators (↑, ↓).
- **`js/script.js`**: The engine of the application. It handles:
    - Data fetching and `rowCache` optimization.
    - Dynamic table rendering and column sorting.
    - Specialized UI logic (e.g., auto-selecting "Pancake" for "Fansign" activities).
    - Multi-schedule support (toggling between "Plynoi Schedule" and standard schedule).
- **`js/schedule.json`**: The single source of truth for the standard schedule data.
- **`js/plynoi_schedule.json`**: Data source for the specialized "Plynoi Schedule".

## 🚀 Running the Project

- **Local Development**: Because the project uses the `Fetch API` to load local JSON files, it **must** be served via a web server to avoid browser `CORS` restrictions.
- **Commands**:
    - If you have Python installed: `python3 -m http.server 8000`
    - If you use VS Code: Use the "Live Server" extension.
    - If you have Node.js: `npx serve .`

## 📝 Development Conventions

- **Data Management**: Always update the schedule by editing `js/schedule.json` or `js/plynoi_schedule.json`.
- **Filtering & Logic**: Any cross-filter dependencies (like auto-switching members) should be implemented within the filter event listeners in `js/script.js`. The `updateMemberFilterOptions` function handles dynamic dropdown updates.
- **Sorting**: To make a new column sortable, add the `data-sort="property_name"` attribute to the `<th>` in `index.html`.
- **Styling**: New activity types (e.g., `Fansign`) should be added as CSS classes in `css/styles.css` and mapped in the `renderTable` function.
- **Performance**: Maintain the `rowCache` pattern to ensure that filtering and sorting remain instantaneous even with large datasets.
- **Default State**: The application is configured to sort by **Time (Ascending)** by default on page load.
