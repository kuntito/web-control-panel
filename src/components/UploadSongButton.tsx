import { Box, Spinner, Tooltip } from "@chakra-ui/react";
import AppIconButton from "./AppIconButton";
import { UploadIcon } from "./icons/UploadIcon";
import useFileUpload from "../hooks/useFileUpload";
import useAppStore from "../state-management/appStore";

const UploadSongButton = () => {
    const uploadStatus = useAppStore((s) => s.uploadStatus);
    const { triggerFileSelect, UploadFileInput } = useFileUpload();

    return (
        <Box
            position={"absolute"}
            right={"24px"}
        >
            {uploadStatus === 'uploading' ? 
                <Spinner /> :
                (<Tooltip label="upload song">
                    <span>
                        <UploadFileInput />
                        <AppIconButton
                            iconColor="palette.telli"
                            icon={<UploadIcon boxSize={"24px"} />}
                            onClick={triggerFileSelect}
                        />
                    </span>
                </Tooltip>)
            }
        </Box>
    );
};

export default UploadSongButton;
