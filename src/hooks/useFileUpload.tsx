import { ChangeEvent, useRef } from "react";
import useAppStore from "../state-management/appStore";
import useActionWithToast from "./useActionWithToast";

const useFileUpload = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const uploadSong = useAppStore(s => s.uploadSong)
    const executeActionThenToast = useActionWithToast();

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (
        e: ChangeEvent<HTMLInputElement>
    ) => {
        const files = e.target.files;
        if (!files) return;

        const audioFile = files[0];

        await executeActionThenToast(
            () => uploadSong(audioFile)
        )
    }

    const UploadFileInput = () => (
        <input
            ref={fileInputRef}
            type="file"
            accept="audio/mp3,audio/mpeg" // FIXME only mp3 supported by backend...
            hidden
            onChange={handleFileChange}
        />
    );

    return { triggerFileSelect, UploadFileInput }
}

export default useFileUpload;