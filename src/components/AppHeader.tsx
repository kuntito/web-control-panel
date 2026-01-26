import { Divider, Text, HStack, VStack, Box, Tooltip } from "@chakra-ui/react"
import { UploadIcon } from "./icons/UploadIcon";
import useAppStore from "../state-management/appStore";
import useFileUpload from "../hooks/useFileUpload";
import AppIconButton from "./AppIconButton";
import UploadSongButton from "./UploadSongButton";


const AppHeader = () => {
    const songs = useAppStore((s) => s.songs);
    const { triggerFileSelect, UploadFileInput } = useFileUpload();

    
    return <VStack>
        <HStack
            w={"100%"}
            h={"40px"}
            justifyContent={"center"}
            display={"flex"}
            position={"relative"}
        >
            <Text
                fontWeight={"bold"}
                fontSize={"lg"}
                flex={"1"}
                textAlign={"center"}
            >
                Sounds
            </Text>
            {
                songs.length &&
                <UploadSongButton />
            }
        </HStack>
        <Divider bg={"palette.marcelo"} height={0.4}/>
    </VStack>
}

export default AppHeader;