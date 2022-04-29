import { useEffect, useState } from "react";

const useHotelAPI = (adultInput, childrenInput) => {

    useEffect(async () => {

        await fetch(`https://hsrm-hotel-api.herokuapp.com/rooms?adults=${adultInput}&children=${childrenInput}`).then(result => result.json());
    
        return () => {
          // this runs after unmount (if component is removed) - cleanup is done here
          clearInterval(interval);
        };
    }, []); // empty array: "run this after the first render"

      if(!data) {
          loading = lädt;
      }

    return ( 
        loading: data === null,
        error: error
     );
}
 
export default useHotelAPI;



  return <button onClick={countUp}>I was clicked {clicked} times!</button>;