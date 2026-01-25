import { Link } from "react-router-dom";
import { MdOutlineHome, MdOutlineChat, MdOutlineSettings } from "react-icons/md";
import { TbUserSquare } from "react-icons/tb";
import React from "react";
import "../css/NavBar.css";

function NavBar() {
    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <div className="navbar-links">
                    {/* Home page */}
                    <Link to="/" className="nav-link">
                        <MdOutlineHome />
                    </Link>
                    {/* Topics page */}
                    <Link to="/topics" className="nav-link">
                        <MdOutlineChat />
                    </Link>
                    {/* Profile page */}
                    <Link to="/profile" className="nav-link">
                        <TbUserSquare />
                    </Link>
                    {/* Settings page */}
                    <Link to="/settings" className="nav-link">
                        <MdOutlineSettings />
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;
