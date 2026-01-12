import { HOW_TO_RUN } from "@/constants";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center p-0 md:px-4 md:py-10">
        <div className="flex h-screen justify-between md:justify-start overflow-auto md:h-auto flex-col gap-8 rounded-xl bg-white p-6 shadow-sm dark:bg-zinc-950 md:p-10">
          <div className="flex flex-col gap-4">
            <h1 className="text-xl font-semibold text-black dark:text-zinc-100 md:text-2xl">
              Real-Time Feed Dashboard
            </h1>

            <div className="space-y-4 text-sm text-zinc-600 dark:text-zinc-400 md:text-base">
              <p>
                This is a demo{" "}
                <span className="font-medium">real-time dashboard</span> built
                with Next.js App Router, TypeScript, Tailwind, and a mock
                WebSocket server.
              </p>

              <div className="rounded-lg bg-zinc-100 p-3 dark:bg-zinc-900 md:p-4">
                <p className="mb-2 text-sm font-medium text-zinc-900 dark:text-zinc-100 md:text-base">
                  How to run locally:
                </p>

                <pre className="overflow-x-auto whitespace-pre-wrap wrap-break-word rounded-md bg-white/60 p-3 text-xs leading-relaxed text-zinc-800 dark:bg-black/30 dark:text-zinc-300 md:whitespace-pre md:text-sm">
                  {HOW_TO_RUN}
                </pre>
              </div>

              <p>
                Open the feed page to see live events, connection status,
                filtering, and reconnection behavior.
              </p>
              <p className="text-xs text-zinc-400">
                Mock WebSocket runs on <code>ws://localhost:8080</code>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 md:flex-row">
            <Link
              href="/feed"
              className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Open Live Feed →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
