import { create } from "zustand";

interface PlayerState {
  currentSong: any | null;
  queue: any[];
  isPlaying: boolean;
  setSong: (song: any) => void;
  setQueue: (songs: any[]) => void;
  togglePlay: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentSong: null,
  queue: [],
  isPlaying: false,
  setSong: (song) => set({ currentSong: song, isPlaying: true }),
  setQueue: (songs) => set({ queue: songs }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
}));
