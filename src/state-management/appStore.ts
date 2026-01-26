import { dummySongList, Song, toSong } from "../models/Song";
import { create } from "zustand";
import soundsApiClient from "../services/soundsApiClient";
import { ActionResult } from "../types/action.types";
import { SampleFailureResponseUploadSong, SampleSuccessResponseUploadSong, UploadSongResponse } from "../services/types/uploadSong.types";

// TODO implement DRY?
type FetchStatus = 
    | "idle" 
    | "fetching" 
    | "success" 
    | "error";

type UploadStatus = 
    | "idle"
    | "uploading"
    | "success"
    | "error"
    
type DeleteStatus = 
    | "idle"
    | "deleting"
    | "success"
    | "error"

interface appStore {
    songs: Song[];
    fetchStatus: FetchStatus;
    fetchSongs: () => Promise<void>;
    uploadStatus: UploadStatus;
    uploadSong: (file: File) => Promise<ActionResult>;
    deleteStatus: DeleteStatus;
    deleteSong: (songId: string) => Promise<ActionResult>;
}

const useAppStore = create<appStore>((set) => {
    const songs: Song[] = [];
    const fetchStatus: FetchStatus = "idle";
    const uploadStatus: UploadStatus = "idle";
    const deleteStatus: DeleteStatus = "idle";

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

    const uploadSong = async (file: File): Promise<ActionResult> => {
        set({ uploadStatus: "uploading" })

        try {
            const res = await soundsApiClient.uploadSong(file);

            if (res.success) {                
                set({ uploadStatus: "success" })
                return {
                    actionSucceeds: true,
                    message: "song uploaded"
                }
            } else {
                set({ uploadStatus: "error" })
                return {
                    actionSucceeds: false,
                    message: res.clientErrorMessage || "an error occurred"
                };
            }
        } catch {
            set({ uploadStatus: "error" })
            return {
                actionSucceeds: false,
                message: "error occurred, check server"
            };
        }
    }

    const deleteSong = async(songId: string): Promise<ActionResult> => {
        set({ deleteStatus: "deleting" });
        
        try {
            
            const res = await soundsApiClient.deleteSong(songId);
            if (res.success) {
                set({ deleteStatus: "success"});
                return {
                    actionSucceeds: true,
                    message: `song deleted`
                }
            } else {
                set({ deleteStatus: "error"});
                return {
                    actionSucceeds: false,
                    message: res.clientErrorMessage || "an error occurred"
                }

            }

        } catch {
            set({ deleteStatus: "error" });
            return {
                actionSucceeds: false,
                message: "delete failed."
            }

        }
    }

    return {
        songs: songs,
        fetchStatus: fetchStatus,
        fetchSongs: fetchSongs,
        uploadStatus: uploadStatus,
        uploadSong: uploadSong,
        deleteStatus: deleteStatus,
        deleteSong: deleteSong,
    }
})

export default useAppStore;