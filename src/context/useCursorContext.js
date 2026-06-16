import { useContext } from "react";
import { CursorContext } from "./CursorContext";

export function useCursorContext() {
    return useContext(CursorContext);
}