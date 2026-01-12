import type { BaseEvent } from "@/types/feed";

export function FeedItem({ event }: { event: BaseEvent }) {
  return (
    <div className="border-b py-3">
      <div className="text-xs text-gray-500">
        {event.feed} • {new Date(event.ts).toLocaleTimeString()}
      </div>
      <div className="font-medium">{event.title}</div>
      {event.body && <div className="text-sm">{event.body}</div>}
    </div>
  );
}
