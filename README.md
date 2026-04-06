# Screen Recorder

A browser-based screen recording application built with Angular 21.

## Features

- Record your screen with audio
- Capture microphone audio alongside screen content
- Download recordings as WebM files
- Uses WebM VP9 codec for high-quality compression

## Getting Started

### Prerequisites

- Node.js (npm)
- Modern browser with MediaRecorder support

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Navigate to `http://localhost:4200/`.

## Usage

1. Click **Record** to start recording
2. Select a screen, window, or tab to record
3. Grant microphone permissions when prompted
4. Click **Stop Recording** or use the browser's "Stop sharing" button
5. Click **Download Video** to save the recording

## Tech Stack

- Angular 21
- TypeScript
- MediaRecorder API
- WebM format (VP9 codec)

## Browser Support

Requires a browser that supports:
- `navigator.mediaDevices.getDisplayMedia()`
- `MediaRecorder` with `video/webm; codecs=vp9`

Supported browsers: Chrome, Edge, Firefox, Opera
