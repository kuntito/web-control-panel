import { IconButton } from "@chakra-ui/react";
import { ReactElement } from "react";

interface Props {
    icon: ReactElement;
    iconColor: string;
    iconHoverColor: string;
    onClick: () => void;
}

const AppIconButton = ({
    icon,
    iconColor,
    iconHoverColor,
    onClick
}: Props) => {
    return <IconButton
        aria-label="some icon"
        variant={"ghost"} 
        icon={icon}
        _hover={{ 
            bg: "palette.telliTransparent",
        }}
        sx={{
            '& svg': {
                color: iconColor,
            },
            '&:hover svg': {
                color: iconHoverColor,
            }
        }}
    />
}

export default AppIconButton;