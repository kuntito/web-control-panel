import useAppStore from "../state-management/appStore";
import ItemList from "./ItemList";
import SongListItem from "./SongListItem";

const SongList = () => {
    const songs = useAppStore((s) => s.songs);

    return (
        <ItemList
            data={songs}
            renderItem={(item, idx) => (
                <SongListItem
                    key={idx}
                    song={item}
                />
            )}
            showDivider={false}
            edgePadding={8}
            gap={"16px"}
        />
    );
};

export default SongList;
