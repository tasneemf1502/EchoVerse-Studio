# EchoVerse Studio

**Your words, in full voice.** EchoVerse Studio is a small, browser-based writing and narration space. Add a story, choose a language and narration style, then listen with the voices available in your browser.

## Features

- Write in English, Hindi, Kannada, or Urdu.
- Listen with browser-provided speech synthesis voices and adjust the speaking pace.
- Set a narration mood: Gentle, Wonder, Bright, Cozy, or Mystery.
- Follow along with the spoken text and playback progress.
- Start from a sample, upload a plain-text (`.txt`) file, or copy and download your writing.
- Save stories and automatically restore your draft in this browser.
- Switch between dark and light themes.
- Install as a progressive web app and use its cached app shell offline after the first visit.

## Live demo

[Open EchoVerse Studio](https://tasneemf1502.github.io/EchoVerse-Studio/EchoVerse%20Studio.html)

## Run locally

No build step or package installation is required.

1. Clone or download this repository.
2. From the project folder, start a local web server:

   ```powershell
   python -m http.server 8000
   ```

3. While the server is running, open `http://localhost:8000/EchoVerse%20Studio.html` in a modern browser. This local address works only on your computer; use the live demo link above to access the hosted app.

Serving the app over `localhost` enables service-worker features that may not work when opening the HTML file directly. Narration requires a browser with Web Speech API support and at least one suitable voice installed.

## Privacy

EchoVerse Studio has no application server. Drafts and saved stories are stored in the browser's local storage on your device. Narration uses the browser's speech synthesis engine; available voices and their behavior depend on your browser and operating system.

## Project files

| File | Purpose |
| --- | --- |
| `EchoVerse Studio.html` | Main EchoVerse Studio app |
| `manifest.webmanifest` | Progressive web app metadata |
| `sw.js` | Service worker for caching the app shell |
| `echoverse-icon-*` | App icons |
| `EchoVerse – Your Words. Your Voice. Your Story (2).html` | Earlier standalone EchoVerse version |

## Built with

HTML, CSS, and vanilla JavaScript. Speech playback uses the browser's Web Speech API; no framework or build tooling is required.
