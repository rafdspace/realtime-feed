"use client";

import { useEffect, useRef, useState } from "react";
import type { BaseEvent } from "@/types/feed";

type ConnectionState = "CONNECTING" | "CONNECTED" | "DISCONNECTED";

export function useWebSocketFeed(url: string) {
  const [events, setEvents] = useState<BaseEvent[]>([]);
  const [status, setStatus] = useState<ConnectionState>("CONNECTING");

  const malformedCountRef = useRef(0);
  const wsRef = useRef<WebSocket | null>(null);
  const retryRef = useRef(0);
  const seenIdsRef = useRef<Set<string>>(new Set());
  const isOnlineRef = useRef<boolean>(navigator.onLine);

  useEffect(() => {
    let timeout: NodeJS.Timeout | undefined;

    const connect = () => {
      if (!isOnlineRef.current) {
        setStatus("DISCONNECTED");
        return;
      }

      setStatus("CONNECTING");

      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        retryRef.current = 0;
        setStatus("CONNECTED");
      };

      ws.onmessage = (event) => {
        try {
          const data: BaseEvent = JSON.parse(event.data);

          if (!data.id || !data.feed || !data.ts) return;
          if (seenIdsRef.current.has(data.id)) return;

          seenIdsRef.current.add(data.id);
          setEvents((prev) => [data, ...prev]);
        } catch {
          malformedCountRef.current += 1;
          if (malformedCountRef.current <= 3) {
            console.warn("Malformed WebSocket message ignored:", event.data);
          }
        }
      };

      ws.onerror = () => {
        setStatus("DISCONNECTED");
      };

      ws.onclose = () => {
        setStatus("DISCONNECTED");

        if (!isOnlineRef.current) return;

        const retryDelay = Math.min(4000 * 2 ** retryRef.current, 10000);
        retryRef.current += 1;

        timeout = setTimeout(connect, retryDelay);
      };
    };

    const handleOffline = () => {
      isOnlineRef.current = false;
      setStatus("DISCONNECTED");
      wsRef.current?.close();
    };

    const handleOnline = () => {
      isOnlineRef.current = true;
      retryRef.current = 0;
      connect();
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    connect();

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      wsRef.current?.close();
      clearTimeout(timeout);
    };
  }, [url]);

  return { events, status };
}
