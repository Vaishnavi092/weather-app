import React, { useEffect ,useRef,useState} from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import humidity_icon from '../assets/humidity.png'
import wind_icon from '../assets/wind.png'
import clear_icon from '../assets/clear.png'

const Weather = () => {
  const inputRef=useRef();
  const[weatherData,setWeatherData]=useState("");

  const search= async(city)=>{
    if(city===""){
      alert("Please enter a city name");
      return;
    }
    try{
      const url=`https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_APP_ID}&q=${city}`;
      const response=await fetch(url,{
       method:'GET',
       headers:{
        'X-Api-Key':import.meta.env.VITE_APP_ID
       }
      });
      const data=await response.json();
      if(!response.ok){
        setWeatherData("");
        alert(data.message);
        return;
      }
      console.log(data);
      setWeatherData({
        humidity:data.current.humidity,
        windSpeed:data.current.wind_kph,
        temperature:data.current.temp_c,
        location:data.location.name,
        icon:data.current.condition.icon,

      })
    } catch(error){
      setWeatherData("");
      console.error("Error fetching weather data:",error);
    }
  }
  useEffect(()=>{
    search("");
  },[])
  return (
    <div className='weather'>
        <div className="search-bar">
          <input ref={inputRef} type="text" placeholder="search" />
          <img src={search_icon} alt="" onClick={()=>search(inputRef.current.value)}/>
        </div>
        {weatherData!==""?<>
         <img src={weatherData.icon ? `https:${weatherData.icon}` : clear_icon} alt="" className='weather-icon'/>
        <p className="temperature">{weatherData.temperature || '--'}°C</p>
        <p className="location">{weatherData.location || 'Loading...'}</p>
        <div className="weather-data">
          <div className="col">
            <img src={humidity_icon} alt="" />
            <div>
              <p>{weatherData.humidity || '--'}%</p>
              <span>Humidity</span>
            </div>
          </div>
          <div className="col">
            <img src={wind_icon} alt="" />
            <div>
              <p>{weatherData.windSpeed || '--'} kph</p>
              <span>Wind Speed</span>
            </div>
          </div>
        </div>
        </>
          :<></>}
       

    </div>
  )
}

export default Weather