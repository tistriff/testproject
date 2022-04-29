import React from "react";
import useHotelAPI from "../Hooks/useHotelAPI";

/*const dataFormular = styled.dataFormular`
    display: block;
    width: 100%;
    height: 15rem;
    backgroundColor: blue;
`;*/

export const DataFormular = ({adultCount, childrenInput}) => {

    return (
        <div className="dataFormular">
            <h2>Hotel room search</h2>

            <div>
                <div class="adults">
                    <label>No. of adults</label>
                    <input id="adultCount" type="number" value={adultCount}/>
                </div>
                <div>
                    <label >No. of children</label>
                    <input id="childrenCount" type="number"value={childrenInput}/>
                </div>
                <div>
                    <label>Duration of your stay in Days</label>
                    <input id="duration" type="number" placeholder="default: 0"/>
                </div>

                <button id="searchButton" onClick={useHotelAPI}>Search</button>
                
            </div>
        </div>
    )
}

export default DataFormular;
