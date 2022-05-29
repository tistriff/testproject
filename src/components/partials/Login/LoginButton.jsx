import React, { useContext } from "react";
import { LoginContext } from "../../Provider/LoginContextProvider";
import { Button } from "react-bootstrap";

export const LoginButton = () => {
    const { isLoggedIn, logIn, logOut, } = useContext(LoginContext);

    return (
        <div className="loginButton">
            <Button onClick={isLoggedIn ? logOut : logIn} children={isLoggedIn ? "Ausloggen" : "Einloggen"}/>
        </div>
    )
}

export default LoginButton;