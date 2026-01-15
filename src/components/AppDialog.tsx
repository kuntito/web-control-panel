import {
    AlertDialog,
    AlertDialogBody,
    AlertDialogCloseButton,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogOverlay,
    HStack,
} from "@chakra-ui/react";
import { useRef } from "react";

interface Props {
    isOpen: boolean;
    onDismiss: () => void;
    body?: React.ReactNode;
    footer?: React.ReactNode;
}

/**
 * A reusable dialog wrapper around Chakra's AlertDialog.
 * Renders a centered, scaled modal with optional body and footer content.
 * Footer content is typically action buttons
 */
const AppDialog = ({ isOpen, onDismiss, body, footer }: Props) => {
    const cancelRef = useRef<HTMLButtonElement>(null);

    return (
        <AlertDialog
            motionPreset="scale"
            leastDestructiveRef={cancelRef}
            onClose={onDismiss}
            isOpen={isOpen}
            isCentered
            size={"sm"}
        >
            <AlertDialogOverlay />
            <AlertDialogContent
                rounded={"xl"}
                background={"palette.sane"}
                paddingY={"10px"}
            >
                <AlertDialogCloseButton />
                <AlertDialogBody pt={"32px"}>{body}</AlertDialogBody>
                <AlertDialogFooter>
                    <HStack
                        w={"100%"}
                        justifyContent={"center"}
                    >
                        {footer}
                    </HStack>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default AppDialog;
