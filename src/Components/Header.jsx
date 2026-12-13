import { Link } from "react-router-dom";

function Header({ bgColor, textColor,text="Review app" }) {
    return (
        <div style={{
            backgroundColor: bgColor,
            color: textColor
        }} className="header">
            <Link to="/" href="/"><h1>{text}</h1></Link>

            <Link to="/blog" href="/blog">Blog</Link>
            <Link to="/about" href="/about">About</Link>
        </div>
    )
}

export default Header;