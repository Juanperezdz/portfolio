
import Cursor from "../../components/Cursor/Cursor";
import Header from "../../components/Header/Header";
import InternalLink from "../../components/Links/Link.jsx";
import "./Home.css";

function Home() {
    const technologies = [
        "Frontend",
        "Backend",
        "Web Design",
        "App Design",
        "React",
        "Angular",
        "Spring Boot",
        "Docker",
        "Node.js"
    ];

    return (
        <>
            <Cursor />
            <Header />
            <div id="inicio" className="page-wrapper home">
                <main className="home-content-wrapper">
                    <div className="name-wrapper">
                        <div>J</div>
                        <div>U</div>
                        <div>A</div>
                        <div>N</div>
                    </div>
                    <div className="name-wrapper">
                        <div>D</div>
                        <div>I</div>
                        <div>E</div>
                        <div>G</div>
                        <div>O</div>
                    </div>
                    <div className="home-links-wrapper">
                        <div>
                            <InternalLink
                                className="home-link"
                                to="/work"
                            >
                                mira mi trabajo
                            </InternalLink>
                        </div>
                        <div>
                            <InternalLink
                                className="home-link"
                                to="/contact"
                            >
                                contáctame
                            </InternalLink>
                        </div>
                    </div>
                </main>
            </div>

            <footer>
                <div className="tecnologias">

                    <div className="tecnologias-track">

                        <div className="tecnologias-group">
                            {technologies.map((tech, index) => (
                                <div
                                    key={index}
                                    className="technology-item"
                                >
                                    <span className="text-small">
                                        {tech}
                                    </span>

                                    <div className="bullet"></div>
                                </div>
                            ))}
                        </div>

                        <div
                            className="tecnologias-group"
                            aria-hidden="true"
                        >
                            {technologies.map((tech, index) => (
                                <div
                                    key={`copy-${index}`}
                                    className="technology-item"
                                >
                                    <span className="text-small">
                                        {tech}
                                    </span>

                                    <div className="bullet"></div>
                                </div>
                            ))}
                        </div>

                        <div
                            className="tecnologias-group"
                            aria-hidden="true"
                        >
                            {technologies.map((tech, index) => (
                                <div
                                    key={`copy-${index}`}
                                    className="technology-item"
                                >
                                    <span className="text-small">
                                        {tech}
                                    </span>

                                    <div className="bullet"></div>
                                </div>
                            ))}
                        </div>

                        <div
                            className="tecnologias-group"
                            aria-hidden="true"
                        >
                            {technologies.map((tech, index) => (
                                <div
                                    key={`copy-${index}`}
                                    className="technology-item"
                                >
                                    <span className="text-small">
                                        {tech}
                                    </span>

                                    <div className="bullet"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>
        </>

    );
}

export default Home;