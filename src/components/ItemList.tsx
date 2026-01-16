import { Box, Divider, VStack } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface Props<T> {
    data: T[];
    renderItem: (item: T, idx: number) => ReactNode;
    showDivider?: boolean;
    edgePadding?: number;
    gap?: string;
}

/**
 * A generic list component that renders items with optional dividers and edge padding.
 * Pass any data array and a renderItem function to customize how each item is displayed.
 */
const ItemList = <T,>({
    data,
    renderItem,
    showDivider,
    edgePadding = 4,
    gap = "0px",
}: Props<T>) => {
    return (
        <VStack
            w={"100%"}
            gap={0}
        >
            {data.length && <EdgePadding padding={edgePadding} />}
            <VStack
                w={"100%"}
                divider={showDivider ? <Divider /> : undefined}
                gap={gap}
            >
                {data.map((item, idx) => renderItem(item, idx))}
            </VStack>
            {data.length && <EdgePadding padding={edgePadding} />}
        </VStack>
    );
};

const EdgePadding = ({ padding }: { padding: number }) => {
    return <Box height={padding} />;
};

export default ItemList;
