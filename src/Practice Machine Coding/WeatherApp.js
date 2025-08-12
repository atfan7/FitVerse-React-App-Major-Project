import React, { useEffect, useState } from "react";
import axios from "axios";

const WeatherApp =()=>{

    const [data,setData] =useState(null);



    const getWeatherdata =(latitude,longitude)=>{

        axios.get(``)
        .then((res)=>{
            setData(res)


        })

        .catch((err)=>{
            console.log(err)


        })



    }

    useEffect(()=>{

        if(navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position)=>{

                console.log(position)

                const {latitude,longitude} =position.coords
                getWeatherdata(latitude,longitude)
            },
                  (error) => {
                   console.error("Geolocation error:", error);
        alert("Unable to retrieve your location. Please try again or check your permissions.");
       
      }
                
            )
        }
  })


    return(
       <div className="container p-5">

        <div>

            <h2>City name : {data.name}</h2>

            <h2>Temperature : {data.main.temp}</h2>
            
            <h2>Description : {data.description}</h2>
            <h2>Max Temperature : {data.main.temp_max}</h2>
            <h2>Min Temperature : {data.main.temp_min}</h2>
            <h2>Humidity : {data.main.humidity}</h2>
        </div>




       </div>


    )
}

export default WeatherApp ;