import { Divider, Text, HStack, VStack, IconButton, Image } from "@chakra-ui/react"
import { UploadIcon } from "./icons/UploadIcon";
import useAppStore from "../state-management/appStore";

const AppHeader = () => {
    const songs = useAppStore((s) => s.songs);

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
                <IconButton 
                    aria-label="upload"
                    variant={"ghost"}
                    icon={
                        <UploadIcon
                            color={"palette.telli"} 
                            boxSize={"24px"}
                        />
                    }
                    width={"24px"}
                    minW={"24px"}
                    color={"red"}
                    position={"absolute"}
                    right={"24px"}
                />
            }
        </HStack>
        <Divider bg={"palette.marcelo"} height={0.4}/>
    </VStack>
}

export default AppHeader;