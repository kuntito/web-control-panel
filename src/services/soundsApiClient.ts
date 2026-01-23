import { envConfig } from "../config/.envConfig";

const BASE_URL = envConfig.VITE_SOUNDS_API_BASE_URL;

// TODO might need to plce each call and it's types in a separate folder.
export interface ApiSongMd {
    id: string;
    title: string;
    artist: string;
}

interface GetSongMdSuccess {
    success: true;
    songsMd: ApiSongMd[];
}

interface GetSongsMdError {
    success: false;
    debug: { message: string }
}

type GetSongsMdResponse = GetSongMdSuccess | GetSongsMdError;

const soundsApiClient = {
    getSongsMd: async (): Promise<GetSongsMdResponse> => {
        const response = await fetch(`${BASE_URL}/api/sounds/songs-md`);
        return response.json();
    }
}

export default soundsApiClient;