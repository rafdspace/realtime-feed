import { WebSocketServer } from "ws";
import { randomUUID } from "crypto";

const wss = new WebSocketServer({ port: 8080 });

const EVENT_INTERVAL_MS = 2000;

const feeds = ["NEWS", "MARKET", "PRICE"] as const;

const titles = {
  NEWS: [
    "Company announces quarterly earnings",
    "Breaking: CEO steps down",
    "New regulation impacts fintech sector",
    "Startup raises Series B funding",
  ],
  MARKET: [
    "Unusual trading volume detected",
    "Market sentiment turns bearish",
    "Institutional investors increase exposure",
    "Liquidity spike in derivatives market",
  ],
  PRICE: [
    "Price breaks resistance level",
    "Sudden price correction observed",
    "Asset reaches new 30-day high",
    "Volatility increases ahead of event",
  ],
} satisfies Record<(typeof feeds)[number], string[]>;

function randomItem<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomEvent() {
  const feed = randomItem(feeds);

  return {
    id: Math.random() > 0.8 ? "DUPLICATE_ID" : randomUUID(),
    feed,
    ts: Date.now(),
    title: randomItem(titles[feed]),
    body: "Mock websocket payload",
  };
}

wss.on("connection", (ws) => {
  console.log("🟢 Client connected");

  const interval = setInterval(() => {
    if (Math.random() < 0.1) {
      ws.send("INVALID_JSON");
      return;
    }

    ws.send(JSON.stringify(randomEvent()));
  }, EVENT_INTERVAL_MS);

  ws.on("close", () => {
    console.log("🔴 Client disconnected");
    clearInterval(interval);
  });
});

console.log("🚀 Mock WS running on ws://localhost:8080");
