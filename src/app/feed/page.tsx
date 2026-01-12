"use client";

import { useMemo, useState } from "react";
import { FeedType } from "@/types/feed";
import { useWebSocketFeed } from "@/hooks/useWebSocketFeed";
import { FeedTabs } from "@/components/FeedTabs";
import { FeedItem } from "@/components/FeedItem";
import { Badge } from "@/components/Badge";
import { STATUS_VARIANT_MAP } from "@/constants";

export default function FeedPage() {
  const { events, status } = useWebSocketFeed("ws://localhost:8080");

  const [activeFeed, setActiveFeed] = useState<FeedType>(FeedType.ALL);
  const [search, setSearch] = useState("");

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesFeed =
        activeFeed === FeedType.ALL || event.feed === activeFeed;

      const text = `${event.title} ${event.body ?? ""}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());

      return matchesFeed && matchesSearch;
    });
  }, [events, activeFeed, search]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex h-screen w-full max-w-3xl flex-col gap-10 bg-white p-6 md:p-10 shadow-sm dark:bg-zinc-950">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Real-Time Feed</h1>
          <Badge label={status} variant={STATUS_VARIANT_MAP[status]} />
        </div>

        <div className="flex flex-1 overflow-auto flex-col gap-4">
          <FeedTabs active={activeFeed} onChange={setActiveFeed} />

          <input
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-2"
          />

          <div className="flex-1 overflow-y-auto border rounded p-2">
            {filteredEvents.map((event) => (
              <FeedItem key={event.id + event.ts} event={event} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
