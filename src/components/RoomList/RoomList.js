import React from "react";

import css from "./RoomList.module.css";
import { useHotelAPI } from "../Hooks/useHotelAPI";
import 'bootstrap/dist/css/bootstrap.min.css';

export const RoomList = (input) => {

    const { roomData, loading, error } = useHotelAPI(input.adultInput, input.childInput);



    return (
        <div className={css.rooms + " flex-column col-7"}>
            {check(loading, error, roomData)}
        </div>
    )
}

function check(loading, error, roomData) {

    if (loading) {
        return (
            <span className={css.loadMessage}>Loading...</span>
        )
    }

    if (error) {
        return (
            <span className={css.errorMessage}>{error.toString()}</span>
        )
    }

    const result = roomData.map((room, key) => {
        return (
            <div className={css.room + " col-4"} key={key}>
                <image w="250px" h="150px" mt="4px" src={require("../../resources/images/orionthemes-placeholder-image.jpg")} />
                <div className={css.text}>
                    <div className="name">{room.name}</div>
                    <div className="beds-adult">Anz. Betten (Erwachsene):   {room.beds.filter(elem => elem.forChildren === false).length}</div>
                    <div className="beds-adult">Anz. Betten (Kinder):       {room.beds.filter(elem => elem.forChildren).length}</div>
                    <div className="price">Preis:   {room.price}</div>
                    <div className="amount">Anz. verfügbarer Räume: {room.amount}</div>
                </div>
            </div>
        )
    })

    return (
        result
    )

}


export default RoomList;
