import { Box, Image, Text, VStack } from "@chakra-ui/react";

const UploadSongFilePicker = () => {
    const onUploadSongClick = () => {

    }

    return (
        <VStack>
            <Image
                width={"128px"}
                src="/assets/ic_upload.svg"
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
