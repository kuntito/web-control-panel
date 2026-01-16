import { Box, Center, Text } from "@chakra-ui/react";
import AppHeader from "./components/AppHeader";
import UploadSongFilePicker from "./components/UploadSongFilePicker";
import SongListItem from "./components/SongListItem";
import DeleteSongDialog from "./components/DeleteSongDialog";

import SongList from "./components/SongList";
import useAppStore from "./state-management/appStore";

function App() {
    const songs = useAppStore((s) => s.songs);

    return (
        <Box
            w={"100vw"}
            h={"100vh"}
            display={"flex"}
            flexDirection={"column"}
        >
            <AppHeader />
            <Center
                w={"100%"}
                flex={"1"}
                overflow={"auto"}
                alignItems={songs.length ? "flex-start" : "center"}
            >
                {songs.length ? <SongList /> : <UploadSongFilePicker />}
            </Center>
        </Box>
    );
}

export default App;
