export enum FeedType {
  ALL = "ALL",
  NEWS = "NEWS",
  MARKET = "MARKET",
  PRICE = "PRICE",
}

export type BaseEvent = {
  id: string;
  feed: FeedType;
  ts: number;
  title: string;
  body?: string;
};
