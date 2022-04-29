import React from "react";

export const Header = ({children}) => {
    return (
        <div className="header">
            <h2>{children}</h2>
        </div>
    )
}

export default Header;