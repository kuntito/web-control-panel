import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { background, ChakraProvider, extendTheme } from "@chakra-ui/react";

const colors = {
    palette: {
        kdb: "#030303",
        sane: "#111111",
        aguero: "#181818",
        telli: "#FFFFFF",
        marcelo: "#3C3C3C",
        raze: "#68B439",
        debit: "#FD5273",
    }
}

const theme = extendTheme({
    colors,
    styles: {
        global: {
            body: {
                background: "palette.kdb",
            }
        }
    },
})

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
        <App />
    </ChakraProvider>
  </React.StrictMode>,
)
