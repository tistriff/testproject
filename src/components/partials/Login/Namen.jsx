import { useContext } from "react";
import { LoginContext } from "../../Provider/LoginContextProvider";


export const Namen = () => {
    const { isLoggedIn } = useContext(LoginContext);
    if(isLoggedIn) {
        return (
            "Vorname Nachname"
        )
    }
    
}

export default Namen;