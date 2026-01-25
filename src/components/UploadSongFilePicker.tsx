import { Box, Text, VStack } from "@chakra-ui/react";
import useFileUpload from "../hooks/useFileUpload";
import { UploadIcon } from "./icons/UploadIcon";


const UploadSongFilePicker = () => {
    const { triggerFileSelect, UploadFileInput } = useFileUpload();

    return (
        <VStack>
            <UploadFileInput />
            <UploadIcon 
                boxSize={"80px"}
            />
            <Box height={"8px"} />
            <Text
                textDecoration={"underline"}
                cursor={"pointer"}
                fontSize={"modu"}
                onClick={triggerFileSelect}
            >upload songs</Text>
        </VStack>
    );
};

export default UploadSongFilePicker;
