import { useState } from "react";
import { CursorContext } from "./CursorContext";

export function CursorProvider({ children }) {

    const [cursorMode, setCursorMode] = useState({
        type: "default",
        tooltip: ""
    });

    return (
        <CursorContext.Provider
            value={{
                cursorMode,
                setCursorMode
            }}
        >
            {children}
        </CursorContext.Provider>
    );
}