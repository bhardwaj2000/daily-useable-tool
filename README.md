# NotPad - Daily Useable Tool

NotPad is a responsive, browser-based productivity toolkit built with React. It brings 20 commonly used utilities together in one searchable dashboard, with favorites, light/dark/system themes, and browser-local persistence for selected tools.

**Live site:** [NotPad on GitHub Pages](https://bhardwaj2000.github.io/daily-useable-tool/)

## Features

- Search tools by name or description
- Favorite frequently used tools
- Light, dark, and system theme modes
- Responsive dashboard and tool views
- Lazy-loaded tool components
- Copy-to-clipboard actions
- Persistent notes, to-do items, favorites, and theme preferences
- No account or backend required

## Available Tools

| Tool | Description |
| --- | --- |
| Password Generator | Generate passwords with configurable length and character sets |
| JSON Formatter | Validate, format, and beautify JSON |
| URL Shortener | Demonstrate URL shortening with a generated `notpad.app/...` value |
| To-Do List | Create and manage tasks stored in browser local storage |
| Notes App | Write notes with browser-local auto-save |
| Unit Converter | Convert length, weight, and temperature units |
| Age Calculator | Calculate age in years, months, days, and related values |
| EMI Calculator | Calculate Equated Monthly Installments for loans |
| QR Code Generator | Create QR codes from text or URLs |
| Markdown Previewer | Enter Markdown and preview the rendered result |
| Color Picker | Pick colors and work with generated color palettes |
| Base64 Encoder/Decoder | Encode text to Base64 or decode Base64 to text |
| Text Case Converter | Convert text to common case formats |
| Regex Tester | Test regular expressions with real-time matches |
| Stopwatch & Timer | Use a stopwatch and countdown timer |
| Random Number Generator | Generate numbers within a custom range |
| File Size Converter | Convert bytes, KB, MB, GB, and TB |
| Image to Base64 | Convert a selected image into a Base64 string |
| UUID Generator | Generate UUID v4 values |
| Word & Character Counter | Count words, characters, sentences, paragraphs, and other text metrics |

> The URL Shortener is a UI demo only. It generates a short-looking value locally but does not redirect or provide persistent short links. Real shortening requires a backend and URL persistence service.

## Tech Stack

- [React 18](https://react.dev/)
- [Create React App](https://create-react-app.dev/) / `react-scripts`
- JavaScript (ES modules and React Hooks)
- CSS custom properties for themes and layout
- `qrcode.react` for QR code rendering
- `uuid` for UUID generation
- Browser APIs for clipboard access, file reads, local storage, timers, and theme preference detection

## Prerequisites

- Node.js 16 or newer is recommended
- npm 8 or newer is recommended

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/bhardwaj2000/daily-useable-tool.git
   cd daily-useable-tool
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open `http://localhost:3000` in a browser.

The development server reloads automatically when source files change.

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Run the app in development mode |
| `npm test` | Start the interactive test runner |
| `npm run build` | Create an optimized production build in `build/` |
| `npm run eject` | Eject Create React App configuration permanently |

To run tests in CI or once without watch mode:

```bash
CI=true npm test -- --watchAll=false
```

## Production Build

Create a deployable static build:

```bash
npm run build
```

The generated `build/` directory can be deployed to any static hosting provider that supports single-page applications, such as Netlify, Vercel, GitHub Pages, Cloudflare Pages, or an Nginx static host.

For hosts that use SPA routing fallback, configure unknown routes to serve `index.html`. This app currently uses client-side state rather than URL routes.

## GitHub Pages Deployment

The production build is hosted on [GitHub Pages](https://bhardwaj2000.github.io/daily-useable-tool/) from the `gh-pages` branch. After changing the app, run `npm run build` and publish the contents of `build/` to `gh-pages` to update the site.

## Project Structure

```text
.
├── public/
│   └── index.html              # HTML entry point and page metadata
├── src/
│   ├── components/             # App shell, dashboard, navigation, cards, and toast UI
│   ├── hooks/                  # Local storage and theme hooks
│   ├── styles/
│   │   └── global.css          # Global styles and theme variables
│   ├── tools/                  # Individual tool implementations
│   ├── utils/
│   │   ├── helpers.js          # Shared utility functions
│   │   └── toolsData.js        # Tool metadata and dashboard catalog
│   ├── App.js                  # Main application state and view routing
│   └── index.js                # React application entry point
├── package.json
└── package-lock.json
```

## Data and Privacy

NotPad stores data only in the current browser using `localStorage`. No notes, tasks, favorites, or theme settings are sent to a server by this application.

| Local storage key | Data |
| --- | --- |
| `notpad-notes` | Saved notes |
| `notpad-todos` | To-do items |
| `notpad-favorites` | Favorite tool IDs |
| `notpad-theme` | Selected light, dark, or system theme |
| `notpad-resolved-theme` | Resolved theme value |

Clearing the site's browser data removes all locally stored NotPad data. Data does not sync across browsers or devices.

## Browser Support

The app follows the Create React App production browser list:

- Modern browsers with more than 0.2% usage
- Browsers that remain actively maintained
- No Internet Explorer support

## Contributing

Contributions are welcome.

1. Create a feature branch from the default branch.
2. Keep changes small and focused.
3. Follow the existing React, CSS, and naming patterns.
4. Add or update tests for behavior changes when practical.
5. Run `npm run build` before submitting.
6. Open a pull request with a clear description and testing notes.

## Adding a New Tool

To add a tool consistently:

1. Create a component in `src/tools/`.
2. Add the tool metadata to `src/utils/toolsData.js`.
3. Register the lazy import in `src/components/ToolView.js`.
4. Reuse existing controls and CSS classes where possible.
5. Document the new tool in this README.
