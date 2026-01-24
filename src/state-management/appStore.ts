import { dummySongList, Song, toSong } from "../models/Song";
import { create } from "zustand";
import soundsApiClient from "../services/soundsApiClient";

type FetchStatus = 
    | "idle" 
    | "fetching" 
    | "success" 
    | "error";

interface appStore {
    songs: Song[];
    fetchStatus: FetchStatus;
    fetchSongs: () => Promise<void>;
}

const useAppStore = create<appStore>((set, get) => {
    const songs: Song[] = [];
    const fetchStatus: FetchStatus = "idle";

    // TODO are we fetching on every refresh?
    // how do i cache this joint?
    const fetchSongs =  async () => {
        set({ fetchStatus: "fetching" });

        try {

            const res = await soundsApiClient.getSongsMd();
            
            if (res.success) {
                const songs = res.songsMd.map(s => toSong(s));
                set({
                    songs: songs,
                    fetchStatus: "success",
                })
            } else {
                set({ fetchStatus: "error" })
            }
            
        } catch(e) {
            set({ fetchStatus: "error" })
        }

    }

    return {
        songs: songs,
        fetchStatus: fetchStatus,
        fetchSongs: fetchSongs,
    }
})

export default useAppStore;