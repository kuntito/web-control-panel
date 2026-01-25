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

export type GetSongsMdResponse = GetSongMdSuccess | GetSongsMdError;
