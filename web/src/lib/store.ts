import { create } from "zustand";
import type { Transaction } from "./api";

interface LiveState {
  connected: boolean;
  feed: Transaction[];
  setConnected: (connected: boolean) => void;
  pushTransaction: (tx: Transaction) => void;
  setFeed: (feed: Transaction[]) => void;
  clearFeed: () => void;
}

const MAX_FEED_ITEMS = 200;

export const useLive = create<LiveState>((set) => ({
  connected: false,
  feed: [],
  setConnected: (connected) => set({ connected }),
  pushTransaction: (tx) =>
    set((state) => {
      if (state.feed.some((item) => item.id === tx.id)) {
        return state;
      }
      return {
        feed: [tx, ...state.feed].slice(0, MAX_FEED_ITEMS),
      };
    }),
  setFeed: (feed) => set({ feed: feed.slice(0, MAX_FEED_ITEMS) }),
  clearFeed: () => set({ feed: [] }),
}));
