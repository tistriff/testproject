import React from "react";

import css from "./RoomList.css";
import {useHotelAPI} from "../Hooks/useHotelAPI";

const imageSrc = "../../resources/images/orionthemes-placeholder-image.jpg";

export const RoomList = (input) => {

    const {roomData, loading, error} = useHotelAPI(input.adultInput, input.childInput);

    if (loading) {
        return <span className={css.loadMessage}>Loading...</span>
    }

    if (error) {
        return <span className={css.errorMessage}>{error.toString()}</span>
    }

    return (
        <div className="roomList">
            {roomData.map((room, key) => {
                return (
                    <div className={css.room} key={key}>
                        <image w="250px" h="150px" mt="4px" src={require("../../resources/images/orionthemes-placeholder-image.jpg")}/>
                        <div className="name">{room.name}</div>
                        <div className="beds-adult">{room.beds.filter(elem => elem.forChildren === false).length}</div>
                        <div className="beds-adult">{room.beds.filter(elem => elem.forChildren).length}</div>
                        <div className="price">{room.price}</div>
                        <div className="amount">{room.amount}</div>
                    </div>
                )
            })}
        </div>
    )

    /*{Object.keys(room).forEach(elem => {
        console.log(room[elem]);
        return (
            <div className={elem}>{room[elem]}</div>
        )
    })}*/
}


export default RoomList;
