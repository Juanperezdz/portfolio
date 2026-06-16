import "./Cursor.css";
import { useCursor } from "../../hooks/useCursor";
import { useCursorContext } from "../../context/useCursorContext";

function Cursor() {
    const { cursorMode } = useCursorContext();

    useCursor(cursorMode);

    return (
        <>
            <div className="background"></div>
            <div className="cursor-dot"></div>
            <div className="cursor"></div>
            <div className="cursor-inner">
                <div className="tooltip"><span className="tooltip-descripcion"></span></div>
                <div className="tooltip image">
                    <img src=""></img>
                    <span className="tooltip-descripcion"></span>
                </div>
            </div>
        </>
    );
}

export default Cursor;