import { HStack, Text, VStack, IconButton, Image } from "@chakra-ui/react";
import { Song } from "../models/Song";
import { useState } from "react";
import DeleteSongDialog from "./DeleteSongDialog";
import { DeleteIcon } from "./icons/DeleteIcon";

interface Props {
    song: Song;
}

const SongListItem = ({ song }: Props) => {
    const { title, artist } = song;
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const onDismissDialog = () => {
        setIsDialogOpen(false);
    }

    return (
        <>
            <HStack w={"432px"}>
                <VStack
                    w={"100%"}
                    gap={0}
                    alignItems={"start"}
                >
                    <Text
                        fontWeight={"bold"}
                        fontSize={"18px"}
                    >
                        {title}
                    </Text>
                    <Text
                        fontWeight={"light"}
                        fontSize={"16px"}
                    >
                        {artist}
                    </Text>
                </VStack>
                <IconButton
                    aria-label="upload"
                    variant={"ghost"}
                    icon={<DeleteIcon boxSize={"24px"} />}
                    onClick={() => setIsDialogOpen(true)}
                />
            </HStack>
            <DeleteSongDialog
                song={song}
                isOpen={isDialogOpen}
                onDismiss={onDismissDialog}
            />
        </>
    );
};

export default SongListItem;
