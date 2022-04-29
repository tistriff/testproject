import React from "react";

import DataFormular from './DataFormular/DataFormular';
import RoomList from './RoomList/RoomList.js';

export const Content = ({}) => {
    return (
        <div className="content">
            <DataFormular/>
            <RoomList/>
        </div>
    )
}

export default Content;
