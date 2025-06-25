import { useState } from "react";
import { useEffect } from "react";
import moment from 'moment-timezone';

function Livetime({city}){

    const [time,settime]=useState("");

       useEffect(()=>{
        const updateclock=()=>{
            const currenttime=moment().tz(city).format("HH:mm");
            settime(currenttime);
        }
        const interval=setInterval(updateclock,1000);

      return ()=>
        clearInterval(interval);
       },[{city}]);
        return (
            <div className="text-5xl font-semibold text-white rotate-270">
               {time ? (
                    <div  className="opacity-25 winky-sans bg-gradient-to-t from-transparent to-white bg-clip-text text-transparent">
                        <span>{city.split("/")[1]} :</span>
                        <span>{time}</span>
                    </div>
               ) :(
                <div>Loding...</div>
               )
               }
                       
            </div>
        )
}
export default Livetime