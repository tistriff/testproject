import React, {useState} from "react";

import "./DataFormular.css"

interface dataFormularProps {
    setAdults: (count: number) => void;
    setChildren: (count: number) => void;
}

export const DataFormular = ({setAdults, setChildren}: dataFormularProps, ) => {

    const [adultValue, setAdultVal] = useState(0);
    const [childValue, setChildVal] = useState(0);

    return (
        <div className="dataFormular">
            <h3>Hotel room search</h3>

            <div className="form-wrapper">
                <div className="input-slot">
                    <label>No. of adults</label>
                    <input id="adultCount" type="number" value={adultValue} onChange={e => setAdultVal(Number(e.target.value))}/>
                </div>
                <div className="input-slot">
                    <label>No. of children</label>
                    <input id="childrenCount" type="number" value={childValue} onChange={e => setChildVal(Number(e.target.value))}/>
                </div>
                <div className="input-slot">
                    <label>Duration to stay in days</label>
                    <input id="duration" type="number" value={0}/>
                </div>

                <button className="searchButton" onClick={e => {
                    setAdults(adultValue);
                    setChildren(childValue.valueOf());
                }}>Search</button>

            </div>
        </div>
    )
}

export default DataFormular;
