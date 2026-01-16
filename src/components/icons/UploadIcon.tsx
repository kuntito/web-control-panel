import { createIcon } from "@chakra-ui/react";

export const UploadIcon = createIcon({
    displayName: "UploadIcon",
    viewBox: "0 0 128 128",
    defaultProps: {
        strokeWidth: "8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        fill: "none",
        color: "palette.marcelo"
    },
    path: [
        <path
            key="1"
            d="M64 80V10.6666M64 10.6666L80 29.3333M64 10.6666L48 29.3333"
            stroke="currentColor"
        />,
        <path
            key="2"
            d="M42.6667 117.333H85.3333C100.416 117.333 107.963 117.333 112.645 112.65C117.333 107.957 117.333 100.421 117.333 85.333V79.9997C117.333 64.917 117.333 57.3757 112.645 52.6877C108.549 48.5917 102.267 48.0744 90.6667 48.0104M37.3334 48.0104C25.7334 48.0744 19.4507 48.5917 15.3547 52.6877C10.6667 57.3757 10.6667 64.917 10.6667 79.9997V85.333C10.6667 100.421 10.6667 107.962 15.3547 112.65C16.9547 114.25 18.8854 115.301 21.3334 115.994"
            stroke="currentColor"
        />,
    ],
});
