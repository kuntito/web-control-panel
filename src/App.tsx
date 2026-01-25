import './config/.envConfig'
import { Box, Center, Spinner } from "@chakra-ui/react";
import AppHeader from "./components/AppHeader";
import UploadSongFilePicker from "./components/UploadSongFilePicker";

import SongList from "./components/SongList";
import useAppStore from "./state-management/appStore";
import { useEffect } from 'react';
import ServerDownRetry from './components/ServerDownRetry';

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
    const fetchStatus = useAppStore(s => s.fetchStatus);
    const fetchSongs = useAppStore((s) => s.fetchSongs);

    useEffect(() => {
        fetchSongs();
    }, []);

    if (fetchStatus == "fetching") {
        return (
            <Center w={"100%"} flex={"1"}>
                <Spinner/>
            </Center>
        )
    }

    if (fetchStatus == "error") {
        return (
            <Center w={"100%"} flex={"1"}>
                <ServerDownRetry />
             </Center>
        )
    }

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
