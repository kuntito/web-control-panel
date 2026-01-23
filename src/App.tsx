import './config/.envConfig'
import { Box, Center } from "@chakra-ui/react";
import AppHeader from "./components/AppHeader";
import UploadSongFilePicker from "./components/UploadSongFilePicker";

import SongList from "./components/SongList";
import useAppStore from "./state-management/appStore";

function App() {
    return (
        <Box
            w={"100vw"}
            h={"100vh"}
            display={"flex"}
            flexDirection={"column"}
        >
            <AppHeader />
            <Content />
        </Box>
    );
}

export default App;

const Content = () => {
    const songs = useAppStore((s) => s.songs);

    return (
        <Center
            w={"100%"}
            flex={"1"}
            overflow={"auto"}
            alignItems={songs.length ? "flex-start" : "center"}
        >
            {songs.length ? <SongList /> : <UploadSongFilePicker />}
        </Center>
    );
};
