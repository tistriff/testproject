import React from "react";
import Navigation from "./Navigation/Navigation";

export const Header = ({ children }) => {

    return (
        <div className="header">
            <div>
                <h2>{children}</h2>
                <Navigation />
            </div>
            <br />
            <hr />
        </div>
    )
}

export default Header;