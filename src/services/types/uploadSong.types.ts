interface UploadSongSuccess {
    success: true
}

interface UploadSongFailure {
    success: false,
    clientErrorMessage?: string,
    debug?: object,
}

export type UploadSongResponse = UploadSongSuccess | UploadSongFailure;

export const SampleSuccessResponseUploadSong = {
    success: true
}

export const SampleFailureResponseUploadSong = {
    success: false,
    clientErrorMessage: "sumn' wrong, i hold my head",
    debug: {}
}