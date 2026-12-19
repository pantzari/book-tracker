# Book Tracker

Book Tracker is a desktop app for building and browsing a personal book library. Search for books online, add them to your collection, and view available cover art and book details.

## Features

- Search the Open Library catalog by title or keyword.
- Add a search result or enter a book manually.
- Prevent duplicate entries by matching book titles and authors without regard to capitalization.
- Filter your library by title or author, browse the collection, and remove books.
- Open a detail page with publication information and an available synopsis.
- Load cover images lazily, with loading and error placeholders.
- Save the collection locally so it is available when you reopen the app.

## Technology

![Vue 3](https://img.shields.io/badge/Vue.js-3-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)
![Vue Router](https://img.shields.io/badge/Vue_Router-Routing-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)
![Open Library](https://img.shields.io/badge/Open_Library-API-A6B35A?style=for-the-badge)
![REST API](https://img.shields.io/badge/REST_API-Open_Library-3178C6?style=for-the-badge&logo=javascript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?style=for-the-badge&logo=electron&logoColor=white)
![localStorage](https://img.shields.io/badge/localStorage-Persistence-5A5A5A?style=for-the-badge)
![electron-builder](https://img.shields.io/badge/electron--builder-Packaging-2B2E3A?style=for-the-badge&logo=electron&logoColor=white)

The app uses Vue 3's Composition API and `<script setup>`. Vue Router handles navigation, with hash routing in the packaged desktop app and web-history routing in the browser. It consumes Open Library's REST API using the browser `fetch()` API.

## Download

Prebuilt Windows installers will be published on the [GitHub Releases](https://github.com/pantzari/book-tracker/releases/tag/book-tracker) page. Download the latest setup `.exe` and run it; Node.js is only needed if you want to run or build the project from source.

## Run locally

Install [Node.js](https://nodejs.org/) and npm, then run:

```sh
npm install
npm run electron
```

To run only the Vite development server in a browser:

```sh
npm run dev
```

## Build

Create a production web build:

```sh
npm run build
```

Build the Windows desktop app and installer:

```sh
npm run release
```

The installer is written to the `release/` directory.

## Data and API notes

The app stores your collection in the local app's `localStorage`. Book search and available synopsis data are retrieved from the Open Library REST API with HTTP requests made through `fetch()`. Cover images are loaded directly from Open Library's cover service. These online features require an internet connection.
