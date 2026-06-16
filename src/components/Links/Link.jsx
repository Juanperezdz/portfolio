import { Link } from "react-router-dom";
import "./Link.css";

function InternalLink({
                          className = "",
                          to,
                          children
                      }) {

    return (
        <Link className={`internal-link ${className}`} to={to}>
            {children}
        </Link>
    );
}

export default InternalLink;