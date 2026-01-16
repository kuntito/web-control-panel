import { Box, Image, Text, VStack } from "@chakra-ui/react";
import { UploadIcon } from "./icons/UploadIcon";

const UploadSongFilePicker = () => {
    const onUploadSongClick = () => {

    }

    return (
        <VStack>
            <UploadIcon
                boxSize={"128px"}
            />
            <Box height={"8px"} />
            <Text
                textDecoration={"underline"}
                cursor={"pointer"}
                onClick={onUploadSongClick}
            >upload songs</Text>
        </VStack>
    );
};

export default UploadSongFilePicker;
