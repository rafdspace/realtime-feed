export const STATUS_VARIANT_MAP = {
  CONNECTED: "success",
  DISCONNECTED: "error",
  CONNECTING: "warning",
} as const;

export const HOW_TO_RUN = `# First time only (if node_modules does not exist)
npm install

# Terminal 1 – start mock websocket
npm run ws

# Terminal 2 – start next app
npm run dev`;
