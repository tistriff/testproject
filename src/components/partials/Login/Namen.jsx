import { useContext } from "react";
import { LoginContext } from "../../Provider/LoginContextProvider";


export const Namen = () => {
    const { isLoggedIn, vorname, nachname } = useContext(LoginContext);
    if(isLoggedIn) {
        return (
            `Hello ${vorname} ${nachname}`
        )
    }
    
}

export default Namen;