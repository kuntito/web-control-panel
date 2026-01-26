import { envConfig } from "../config/.envConfig";
import fetchWithTimeout from "./helpers/fetchWithTimeout";
import { DeleteSongResponse } from "./types/deleteSong.types";
import { GetSongsMdResponse } from "./types/getSongsMd.types";
import { SampleFailureResponseUploadSong, SampleSuccessResponseUploadSong, UploadSongResponse } from "./types/uploadSong.types";

const BASE_URL = envConfig.VITE_SOUNDS_API_BASE_URL;

// TODO, `${BASE_URL}/api/sounds/..` DRY?
const soundsApiClient = {
    getSongsMd: async (): Promise<GetSongsMdResponse> => {
        const response = await fetchWithTimeout(`${BASE_URL}/api/sounds/songs-md`);
        return response.json();
    },
    uploadSong: async (file: File): Promise<UploadSongResponse> => {
        const formData = new FormData();
        formData.append('audio', file);

        const response = await fetch(`${BASE_URL}/api/sounds/song`, {
            method: 'POST',
            body: formData,
        });
        
        return response.json();
    },
    deleteSong: async(songId: string): Promise<DeleteSongResponse> => {
        const response = await fetch(`${BASE_URL}/api/sounds/${songId}`, {
            method: "DELETE"
        });

        return response.json();
    }
}

export default soundsApiClient;