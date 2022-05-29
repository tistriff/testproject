import {useEffect, useState} from "react";

export const useHotelAPI = (adultInput: number, childInput: number) => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [roomData, setRoomData] = useState([]);

    useEffect(() =>{
        setLoading(true);
        setError("");

        async function fetchData() {
            fetch(`https://hsrm-hotel-api.herokuapp.com/rooms?adults=${adultInput.toString()}&children=${childInput.toString()}`)
                .then(result => {
                    if (!result.ok) {
                        throw new Error(result.status.toString());
                    }
                    return result.json();
                })
                .then(result => setRoomData(result)
                    )
                .catch(e => {
                    setError(e);
                })
                .finally(() => {
                    setLoading(false);
                });
        }

        fetchData();

    }, [adultInput, childInput]);




    return {
        roomData, loading, error
    }
}

export default useHotelAPI;