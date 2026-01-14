import { Divider, Text, HStack, VStack } from "@chakra-ui/react"

const AppHeader = () => {
    return <VStack>
        <HStack
            w={"100%"}
            h={"40px"}
            justifyContent={"center"}
        >
            <Text
                fontWeight={"bold"}
                fontSize={"md"}
            >
                Sounds
            </Text>
        </HStack>
        <Divider bg={"palette.marcelo"} height={0.4}/>
    </VStack>
}

export default AppHeader;