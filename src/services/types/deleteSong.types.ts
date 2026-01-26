interface DeleteSongSuccessRes {
    success: true
}

interface DeleteSongFailureRes {
    success: false,
    clientErrorMessage?: string;
    debug?: object;
}

export type DeleteSongResponse = DeleteSongSuccessRes | DeleteSongFailureRes;