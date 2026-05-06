import React, { useState } from 'react'
 
function Weather() {
    const [city, setCity] = useState("");
    const [weather,setWeather] = useState(null);
    const [error,setError] = useState("")
    const handleCityChange = (event) =>{
        setCity(event.target.value)
    }

  const fetchWeather = async () =>{
    try{
      setError("")
      setWeather(null)
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'73715d870a34097d34635d59f3980622'}`);
          const data = await response.json();
          if(data.cod === "404"){
            setError("City not found! Please enter a valid city name")
            return;
          }
       setWeather(data);
    }
    catch (error){
      setError("Somthing went wrong Please try again")
      console.log("Error fetching weather data",error);
    }
  }
  const handleClick = () =>{
if(!city.trim()){
      setError("Please enter a city name!")
      return;
    }
    fetchWeather()
  }
    
  
  console.log(weather, "weather")
    
  return (
    <div className='weather-container'>
      <input type='text' className='city-input' placeholder='Enter your city name' value={city} onChange={handleCityChange}/><br></br>
      <button className='btn' onClick={handleClick}>Get Weather</button>
      {error && <p style={{color:"red"}}>{error}</p>}
      {weather && <>
      <div className='weather-info'>
        <h3>{weather.name}</h3>
        <p>Temp is {weather.main.temp}</p>
        <p>{weather.weather[0].description}</p>
      </div>
      </>}
    </div>
  )
}

export default Weather
