# Rohan's Sandbox

The personal portfolio of **Rohan Rokkam**, a software engineer in Minneapolis building reliable, high-volume backend systems.

Live: [rohanrokkam.com](https://rohanrokkam.com)

## Highlights

- **Hand-written falling-sand simulation.** The interactive sandbox in the hero is a cellular automaton written from scratch (`src/lib/sand.js`) with no simulation or graphics libraries. The grid lives in a `Uint8Array`, each frame is rendered with a single `ImageData` blit, pointer strokes are interpolated (so touch works too), and the loop pauses when the canvas is off-screen.
- **Small and fast.** React plus about 15 KB of hand-written CSS. No UI framework; the email SDK is only loaded when someone submits the contact form.
- **Accessible.** Semantic landmarks, a skip link, keyboard-friendly navigation, visible focus styles and `prefers-reduced-motion` support.

## Stack

React 18 · Vite 6 · plain CSS · EmailJS (contact form)

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Editing content

All copy (bio, experience, projects, skills, links) lives in [`src/data/content.js`](src/data/content.js). Add a project by appending an object to the `projects` array; the cards render from that data.

## Project structure

```
src/
  components/   Header, Hero, SandCanvas, About, Experience, Projects, Skills, Contact, Footer
  data/         content.js: everything the site says
  lib/          sand.js: the simulation engine
  styles.css    design tokens and all styles
public/         resume PDF, research paper, favicon
```
