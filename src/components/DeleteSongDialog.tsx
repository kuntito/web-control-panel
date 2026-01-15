import { Box, HStack, Text, VStack } from "@chakra-ui/react";
import AppDialog from "./AppDialog";
import AppButton from "./AppButton";
import { Song } from "../models/Song";

interface Props {
    isOpen: boolean;
    onDismiss: () => void;
    song: Song;
}

const DeleteSongDialog = ({ song, isOpen, onDismiss }: Props) => {
    const onCancel = () => {
        onDismiss();
    }

    const onConfirmDelete = () => {
        onDismiss();
    }

    return (
        <AppDialog
            isOpen={isOpen}
            onDismiss={onDismiss}
            body={
                <VStack h={"100%"}>
                    <Text fontSize={"18px"}>confirm delete?</Text>
                    <Box h={"16px"} />
                    <VStack gap={0}>
                        <Text
                            fontWeight={"bold"}
                            fontSize={"18px"}
                        >
                            {song.title}
                        </Text>
                        <Text
                            fontWeight={"light"}
                            fontSize={"16px"}
                        >
                            {song.artist}
                        </Text>
                        <Box h={"16px"} />
                    </VStack>
                </VStack>
            }
            footer={
                <HStack gap={"32px"}>
                    <AppButton
                        variant={"outline"}
                        border={"2px"}
                        onClick={onCancel}
                    >
                        cancel
                    </AppButton>
                    <AppButton 
                        bg={"palette.raze"}
                        onClick={onDismiss}
                    >delete</AppButton>
                </HStack>
            }
        />
    );
};

export default DeleteSongDialog;
