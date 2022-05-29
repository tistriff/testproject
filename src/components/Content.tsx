import React, {useState} from "react";

import DataFormular from './DataFormular/DataFormular';
import RoomList from './RoomList/RoomList';
import "./global.css";
import BookingFormular from "./BookingFormular/BookingFormular";

export const Content = () => {

    const [adultCount, setAdult] = useState(0);
    const [childCount, setChild] = useState(0);
    const [selectedRoom, setSelectedRoom] = useState("");

    return (
        <div className="content">
            
            {selectedRoom === "" ?
                <BookingFormular selectedRoom={selectedRoom}/> :
                <DataFormular setAdults={setAdult} setChildren={setChild}/>
            }
            <RoomList adultInput={adultCount} childInput={childCount} setSelectedRoom={setSelectedRoom}/>
        </div>
    );
}

export default Content;
