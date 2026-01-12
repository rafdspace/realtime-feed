import { FeedType } from "@/types/feed";

type Props = {
  active: FeedType;
  onChange: (feed: FeedType) => void;
};

export function FeedTabs({ active, onChange }: Props) {
  const tabs = Object.values(FeedType);

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
      {tabs.map((tab) => {
        const isActive = active === tab;

        return (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={`whitespace-nowrap text-xs rounded-full px-4 py-1 md:text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500
              ${
                isActive
                  ? "bg-blue-600 text-white dark:bg-blue-500"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
              }
            `}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
