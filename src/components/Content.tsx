import React, {useState} from "react";

import DataFormular from './DataFormular/DataFormular';
import RoomList from './RoomList/RoomList';
import "./global.css";

export const Content = () => {

    const [adultCount, setAdult] = useState(0);
    const [childCount, setChild] = useState(0);

    return (
        <div className="content">
            <DataFormular setAdults={setAdult} setChildren={setChild}/>
            <RoomList adultInput={adultCount} childInput={childCount}/>
        </div>
    );
}

export default Content;
