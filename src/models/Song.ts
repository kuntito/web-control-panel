import { ApiSongMd } from "../services/types/getSongsMd.types";

export interface Song {
    id: string;
    title: string;
    artist: string;
}

export const toSong = (apiSongMd: ApiSongMd): Song => ({
    id: apiSongMd.id,
    title: apiSongMd.title || '...',
    artist: apiSongMd.artist || '...'
})

export const dummySong: Song = {
    id: "0",
    title: "No Drama",
    artist: "Tinashe"
}

export const dummySongList: Song[] = [
    { id: "0", title: "2002", artist: "Anne-Marie" },
    { id: "1", title: "Too Sad To Cry", artist: "Sasha Sloan" },
    { id: "2", title: "No Drama", artist: "Tinashe" },
    { id: "3", title: "Can't Breathe", artist: "Llona" },
    { id: "4", title: "Champion", artist: "Elina Stridh" },
    { id: "5", title: "Worst Luck", artist: "6LACK" },
    { id: "6", title: "Again", artist: "Sasha Sloan" },
    { id: "7", title: "Deep Ends", artist: "Ollie" },
    { id: "8", title: "Higher", artist: "Burna Boy" },
    { id: "9", title: "Drunk in the Bathtub", artist: "Jessie Murph" },
    { id: "10", title: "Masquerade", artist: "Elina Stridh" },
    { id: "11", title: "Holy Ghost", artist: "Omah Lay" },
    { id: "12", title: "Pray", artist: "Jessie Murph" },
    { id: "13", title: "Monica Lewinsky", artist: "SAINt JHN" },
    { id: "14", title: "Trophies", artist: "SAINt JHN" },
    { id: "15", title: "Rara", artist: "Tml Vibez" },
    { id: "16", title: "365 Days", artist: "Tml Vibez" },
    { id: "17", title: "Diet Coke", artist: "Pusha T" },
    { id: "18", title: "Ace Trumpets", artist: "Clipse" },
    { id: "19", title: "Best Of Me", artist: "BNXN" },
]
