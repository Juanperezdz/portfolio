import { Link } from "react-router-dom";
import { useCursorContext } from "../../context/useCursorContext";
import "./Header.css";

function Header() {

    const { setCursorMode } = useCursorContext();

    return (
        <header>

            <div
                id="logo"
                onMouseEnter={() =>
                    setCursorMode({
                        type: "logo",
                        tooltip: "Home"
                    })
                }
                onMouseLeave={() =>
                    setCursorMode({
                        type: "default",
                        tooltip: ""
                    })
                }
            >
                <p>
                    <Link to="/">JP</Link>
                </p>
            </div>

            <div
                id="icono-menu"
                onMouseEnter={() =>
                    setCursorMode({
                        type: "menu",
                        tooltip: "Menú"
                    })
                }
                onMouseLeave={() =>
                    setCursorMode({
                        type: "default",
                        tooltip: ""
                    })
                }
            >
                <span className="circle-left-top"></span>
                <span className="circle-right-top"></span>
                <span className="circle-left-bottom"></span>
                <span className="circle-right-bottom"></span>
            </div>

        </header>
    );
}

export default Header;