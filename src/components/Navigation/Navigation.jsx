import React from "react";
import { LoginButton } from "../partials/Login/LoginMain";
import Namen from "../partials/Login/Namen";
import { LoginContextProvider } from "../Provider/LoginContextProvider";


export const Navigation = () => {

    return (
        <div className="Navigation">
            <LoginContextProvider>
                <Namen/>
                <LoginButton />
            </LoginContextProvider>
        </div>
    )
}

export default Navigation;