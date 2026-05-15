# BNK48 Locker Box Schedule

- Last Updated: May 2025

A lightweight, interactive web application to display and filter the (some of) BNK48 members Locker Box schedule on May, 16th @ Paradise Park. This project focuses on clean code organization and optimized performance using modern JavaScript techniques.

## Website Access

[https://plynoi.github.io/shock-me-girl-lockerbox-2026/](https://plynoi.github.io/shock-me-girl-lockerbox-2026/) website hosted by GitHub Pages.

## 🚀 Features

- **Dynamic Data Loading**: Fetches schedule data from a central `schedule.json` file.
- **Interactive Filtering**: Filter by Activity and Member to find specific rounds instantly.
- **Multi-Schedule Support**: Toggle between the full schedule and a specialized "Plynoi Schedule" using a single JSON source.
- **Smart Logic**: Automatic context-aware filtering (e.g., auto-selecting "Pancake" when "Fansign" is chosen).
- **Column Sorting**: Click any table header to sort by that column in ascending or descending order.
- **Default Ordering**: Automatically sorts by time on initial load.
- **Optimized Performance**: Uses row caching and single-batch DOM updates for a smooth user experience.
- **Responsive Design**: Support for mobile, iPad, and desktop displays with smooth horizontal table scrolling.
- **Clean Structure**: Separates HTML, CSS, JS, and Data for better maintainability.

## 📁 Project Structure

```text
/
├── index.html       # Application structure
├── css/
│   └── styles.css   # Visual styling
├── js/
│   ├── script.js    # Optimized interaction logic
│   └── schedule.json # Unified schedule data source
└── LICENSE.md       # MIT License
```

## 🛠️ Tech Stack

- **HTML5**: Semantic markup.
- **CSS3**: Modern layout and styling.
- **JavaScript (ES6+)**: Async/Await, Fetch API, and DOM optimization.

## 📖 Usage

Simply open `index.html` in a web browser to view the application. 

*Note: Since the application uses the Fetch API to load `schedule.json`, it should be served via a local web server (like Live Server in VS Code) to avoid CORS issues when running locally.*

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.
