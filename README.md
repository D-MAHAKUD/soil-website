# 🌱 Soil & Crop Classifier

A web app that identifies soil type from a photograph and recommends the best crops to grow. Built with React, Vite, and TailwindCSS.

## Features

- **Soil Classification** — Upload a photo of land/soil to identify its type (Sandy, Loamy, Clayey, Black, or Red)
- **Crop Recommendations** — Get curated crop suggestions tailored to the detected soil type
- **Multilingual** — Supports English, Hindi, and Odia
- **Camera Support** — Take photos directly from your device camera
- **Fully Offline** — No API keys or server required; classification runs entirely in the browser

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview   # preview the built app locally
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

> **Note:** Before deploying, update the `base` field in `vite.config.ts` to match your repository name (e.g., `'/soil-classifier/'`).

## Tech Stack

- **React 19** + TypeScript
- **Vite** — fast dev server and build tool
- **TailwindCSS 4** — utility-first styling
- **Motion** — animations
- **Lucide React** — icons

## How It Works

The classifier analyzes the dominant color of the uploaded soil image using HTML Canvas pixel sampling. It maps the average RGB values to one of five soil types based on color heuristics (brightness, red dominance, saturation). Crop recommendations and explanations are served from a curated local database.

## License

Apache-2.0
