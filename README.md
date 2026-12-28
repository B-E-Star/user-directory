# Orbit Connect — User Directory Dashboard MVP

**Author:** Basmala Emad  
**Project:** User Directory Dashboard (MVP)  
**Stack:** React (Create React App), React Hooks, Node.js  
**Data source:** `public/mock_users.json` (static mock file; no backend or database)

## Overview

A lightweight **single-page application** (SPA) prototype. It fetches mock moderator data from a static JSON file and updates the interface in the browser without a full page reload.

## Implementation

- `src/UserDirectory.js` is a function component using **React Hooks** only.
- `useState` initializes `users` to `[]` and `isLoading` to `true`.
- `useEffect` uses an empty dependency array (`[]`) and fetches `/mock_users.json` on mount.
- Conditional rendering displays **Loading...** while the request is in progress, then maps the user array into profiles using `key={user.id}`.
- JSX uses a single root element, closed/self-closing tags where appropriate, and camelCase attributes such as `className`.
- `React.StrictMode` wraps the app in `src/index.js`.

## 1. What is the structural difference between a single-page application and a multiple-page application?

A **multiple-page application (MPA)** typically requests a new HTML document from the server when the user navigates to another page. The browser then loads and displays that document, producing a full-page navigation.

A **single-page application (SPA)** loads an initial HTML document and JavaScript application. After that initial load, JavaScript updates the visible interface dynamically, often by changing the DOM and application state without requesting a completely new HTML document for each interaction. This MVP uses React to update the user directory in-page.

## 2. Why might we migrate to Next.js in the future for server-side rendering?

This MVP uses client-side rendering: the browser downloads and runs the JavaScript before the user directory is rendered. **Next.js** can support **server-side rendering (SSR)**, where the server generates HTML for a request and sends rendered content to the browser.

SSR can improve the amount of meaningful content available on the initial response and can help search engines and social crawlers read public pages and metadata. This is particularly useful if Orbit Connect later exposes public profiles or other indexable content. Next.js also provides a broader application framework with routing and server-side capabilities. For this internal MVP, the simpler CRA setup is sufficient.

## 3. What is the purpose of Strict Mode in the development environment?

`<React.StrictMode>` is a development-only helper that highlights potential problems in a React application. It does not add visible UI and does not change production rendering. In React 18 development, Strict Mode may run component render logic and effect setup/cleanup more than once to help reveal unsafe side effects and missing cleanup. Therefore, the mock-data fetch may appear more than once in development tools; that behavior is expected under Strict Mode.

## Run locally

Requirements: Node.js and npm.

```bash
node -v
npx create-react-app user-directory
cd user-directory
npm start
```

If you are using this prepared project folder rather than creating a fresh CRA scaffold, open a terminal in this folder and run:

```bash
npm install
npm start
```

Then open `http://localhost:3000`.

## Project structure

```text
user-directory/
├── public/
│   ├── index.html
│   └── mock_users.json
├── src/
│   ├── App.js
│   ├── UserDirectory.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Submission items still to complete

- **`setup-screenshot.png`:** Capture your own terminal showing the output of `node -v`, the `npx create-react-app user-directory` command, and CRA's successful creation message. This archive does not include a fabricated screenshot.
- **GitHub repository link:** Create a GitHub repository named `user-directory`, commit this project, and push it. A repository URL cannot be created from this local archive.

Do not include `node_modules` in the submitted ZIP. The dependencies are installed locally by running `npm install`.
