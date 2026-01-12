# Real-Time Feed Dashboard (Mock)

This project is a simple **real-time feed dashboard** built with **Next.js**, **TypeScript**, **Tailwind CSS**, and a **mock WebSocket server**.

It demonstrates how a frontend app can consume live events, handle connection status, filtering, and reconnection behavior.

---

## Features

- Real-time data via WebSocket
- Automatic event generation every 2 seconds
- Mock server with random events and edge cases
- Simulated invalid messages
- Duplicate IDs to test frontend handling
- Light & Dark mode support
- Fully responsive UI

## Running the App Locally

```bash
npm install
npm run dev
```

In another terminal, start the mock WebSocket server:

```bash
node mock-server.ts
```

Then open:

```
http://localhost:3000
```

Navigate to `/feed` to see live events.
