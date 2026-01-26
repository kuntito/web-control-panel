import { Box, HStack, Text, VStack } from "@chakra-ui/react";
import AppDialog from "./AppDialog";
import AppButton from "./AppButton";
import { Song } from "../models/Song";
import useAppStore from "../state-management/appStore";
import useActionWithToast from "../hooks/useActionWithToast";

interface Props {
    isOpen: boolean;
    onDismiss: () => void;
    song: Song;
}

const DeleteSongDialog = ({ song, isOpen, onDismiss }: Props) => {
    const deleteSong = useAppStore((s) => s.deleteSong);

    // i want to display a toast after deleting a song..
    const executeActionThenToast = useActionWithToast();

    const onCancel = () => {
        onDismiss();
    };

    const onConfirmDelete = () => {
        executeActionThenToast(() =>
            deleteSong(song.id)
        );
        onDismiss();
    };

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
                            textAlign={"center"}
                            >
                            {song.title}
                        </Text>
                        <Text
                            fontWeight={"light"}
                            fontSize={"16px"}
                            textAlign={"center"}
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
                        color={"palette.telli"}
                        onClick={onCancel}
                    >
                        cancel
                    </AppButton>
                    <AppButton
                        bg={"palette.debit"}
                        color={"palette.telli"}
                        onClick={onConfirmDelete}
                    >
                        delete
                    </AppButton>
                </HStack>
            }
        />
    );
};

export default DeleteSongDialog;
