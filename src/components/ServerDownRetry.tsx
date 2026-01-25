import { Text, VStack } from "@chakra-ui/react"
import AppIconButton from "./AppIconButton"
import { CrossedCloudIcon } from "./icons/CrossedCloudIcon"
import { RetryIcon } from "./icons/RetryIcon"

const ServerDownRetry = () => {
  return (
    <VStack>
        <CrossedCloudIcon 
            boxSize={"80px"}
            cursor={"pointer"}
        />
        <VStack>
            <Text
                fontSize={"modu"}
            >server down, retry</Text>
            <AppIconButton
                icon={<RetryIcon boxSize="24px" />}
                iconColor="palette.marcelo"
                iconColorWhenHovered="palette.telli"
                onClick={() => {}}
            />
        </VStack>
    </VStack>
    
  )
}

export default ServerDownRetry