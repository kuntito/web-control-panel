import { dummySongList, Song, toSong } from "../models/Song";
import { create } from "zustand";
import soundsApiClient from "../services/soundsApiClient";

interface appStore {
    songs: Song[];
    isFetchingSongs: boolean;
    fetchSongs: () => Promise<void>;
}

const useAppStore = create<appStore>((set, get) => {
    const songs: Song[] = [];
    const isFetchingSongs = false;

    const fetchSongs =  async () => {
        set({ isFetchingSongs: true });
        const res = await soundsApiClient.getSongsMd();
        
        if (res.success) {
            const songs = res.songsMd.map(s => toSong(s));
            set({
                songs: songs
            })
        } else {

        }

        set({ isFetchingSongs: false })
    }

    return {
        songs: songs,
        isFetchingSongs: isFetchingSongs,
        fetchSongs: fetchSongs,
    }
})

export default useAppStore;