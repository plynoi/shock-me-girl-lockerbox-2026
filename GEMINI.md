# BNK48 Locker Box Schedule - Project Context

This directory contains a lightweight, interactive web application designed to display and filter the BNK48 Locker Box schedule. The project is built with a focus on high performance and clean separation of concerns.

## 🏗️ Project Overview

- **Purpose**: Provides a searchable and filterable table for BNK48 event schedules.
- **Architecture**: A pure frontend "Single Page Application" (SPA) style setup with externalized data.
- **Technologies**: Vanilla HTML5, CSS3, and modern JavaScript (ES6+).

## 🛠️ Key Components

- **`index.html`**: The structural skeleton. It contains the filter UI and an empty table body that is populated dynamically.
- **`css/styles.css`**: Contains all visual presentation logic, including responsive design and activity-specific color coding.
- **`js/script.js`**: The engine of the application. It uses `async/await` to fetch data and implements a `rowCache` optimization to ensure that filtering thousands of rows remains instantaneous.
- **`js/schedule.json`**: The single source of truth for the schedule data. It is structured as an array of objects for easy consumption by the JavaScript engine.

## 🚀 Running the Project

- **Local Development**: Because the project uses the `Fetch API` to load local JSON files, it **must** be served via a web server to avoid browser `CORS` or `File Protocol` restrictions.
- **Commands**:
    - If you have Python installed: `python3 -m http.server 8000`
    - If you use VS Code: Use the "Live Server" extension.
    - If you have Node.js: `npx serve .`

## 📝 Development Conventions

- **Data Management**: Always update the schedule by editing `js/schedule.json`. Do not hardcode data into `index.html`.
- **Performance**: When modifying `js/script.js`, maintain the `rowCache` pattern. Avoid frequent DOM lookups (`querySelector`) inside loops or event listeners.
- **Styling**: New activity types should be added as specific CSS classes in `css/styles.css` (e.g., `.activity-new-type`) and mapped in the `renderTable` function in `js/script.js`.
- **Comments**: Maintain the clear, descriptive commenting style in `js/script.js` to ensure the project remains beginner-friendly.
