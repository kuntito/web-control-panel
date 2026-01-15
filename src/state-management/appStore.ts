import { dummySongList, Song } from "../models/Song";
import { create } from "zustand";

interface appStore {
    songs: Song[];
}

const useAppStore = create<appStore>((set, get) => {
    const songs = dummySongList;

    return {
        songs: songs
    }
})

export default useAppStore;