import React from "react";

import css from "./RoomList.module.css";
import { useHotelAPI } from "../Hooks/useHotelAPI";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from "react-bootstrap";

function selectionToggle(key, selectedRoom){
    if(key === selectedRoom) {
        return ""
    } else {
        return key
    }
}

export const RoomList = ({adultInput, childInput, setSelectedRoom}) => {

    const { roomData, loading, error } = useHotelAPI(adultInput, childInput);

    return (
        <div className={css.rooms + " flex-column col-7"}>
            {check(loading, error, roomData, setSelectedRoom)}
        </div>
    )
}

function check(loading, error, roomData, setSelectedRoom) {

    if (loading) {
        return (
            <div className={css.room + " col-8"}>
                <span className={css.loadMessage}>Loading...</span>
            </div>
        )
    }

    if (error) {
        return (
            <div className={css.room + " col-8"}>
                <span className={css.errorMessage}>{error.toString()}</span>
            </div>
        )
    }

    const result = roomData.map((room, key) => {
        return (
            <Button className={css.room + " col-5"} key={key} onClick={setSelectedRoom(key)}>
                <image w="250px" h="150px" mt="4px" src={require("../../resources/images/orionthemes-placeholder-image.jpg")} />
                <div className={css.text}>
                    <div className="name">{room.name}</div>
                    <div className="beds-adult">Anz. Betten (Erwachsene):   {room.beds.filter(elem => elem.forChildren === false).length}</div>
                    <div className="beds-adult">Anz. Betten (Kinder):       {room.beds.filter(elem => elem.forChildren).length}</div>
                    <div className="price">Preis:   {room.price}</div>
                    <div className="amount">Anz. verfügbarer Räume: {room.amount}</div>
                </div>
            </Button>
        )
    })

    return (
        result
    )

}


export default RoomList;
