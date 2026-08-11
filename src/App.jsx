import { useEffect, useState } from 'react'
import { FaSearch, FaCloudRain } from "react-icons/fa";
import { MdWindPower } from "react-icons/md";
import './App.css'
import Sun from './sun.png'
import Rain from './rain.png'
import Clouds from './clouds.gif'
import sky from './sky.jpg'


function App() {

  const [weatherData, setWeatherData] = useState({});
  const [CityName, setCityName] = useState("");
  useEffect(function () {
    let url = fetch(
      "https://api.openweathermap.org/data/2.5/weather?q=london&appid=416c3f13499bc9f54e29f8a85c214fd8"
    )

    let data = url.then(function (item) {
      return item.json()
    })

    data.then(function (apidata) {
      setWeatherData(apidata)
    }).catch(function (err) {
      console.log(err)
    })

  }, []);


  const getWeather = () => {

    let url = fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${CityName}&appid=416c3f13499bc9f54e29f8a85c214fd8`
    )

    let data = url.then(function (item) {
      return item.json()
    })

    data.then(function (apidata) {
      setWeatherData(apidata)
    }).catch(function (err) {
      console.log(err)
    })

  }


  let weatherImage = Sun;
  const weatherCondition = weatherData.weather?.[0]?.main;
  if (weatherCondition === "Rain") {
    weatherImage = Rain;
  }
  else if (weatherCondition === "Clouds") {
    weatherImage = Clouds;
  }
  else if (weatherCondition === "sky") {
    weatherImage = sky;
  }

  else if (weatherCondition === "Clear") {
    weatherImage = Sun;
  }


  return (
    <>
      <div className='box'>
        <div className='top'>
          <input
            className='input'
            type="text"
            placeholder="Enter city name"
            onChange={(e) => setCityName(e.target.value)}
          />
          <div className='search'>
            <span onClick={getWeather}>
              <FaSearch />
            </span>
          </div>

        </div>
        <div className='detail'>
          <h1>{weatherData.name}</h1>
          <p>{weatherData.weather?.[0]?.description}</p>
        </div>
        <div className='third'>
          <h1 className='num'>{weatherData.main?.temp? Math.floor(weatherData.main.temp - 273.15): "--"}<sup className='cel'>°C</sup></h1>
          <img className='pic' src={weatherImage} alt={weatherCondition || "weather"}/>
        </div>


        <div className='last'>
          <div className='left'>
            <FaCloudRain className='rainicon' />
            <p className='flike'>{weatherData.main?.feels_like? Math.floor(weatherData.main.feels_like - 273.15): "--"}°C feels like</p>
          </div>


          <div className='right'>
            <MdWindPower className='wicon' />
            <p className='wspeed'>{weatherData.wind?.speed? Math.floor(weatherData.wind.speed * 3.6): "--"} km/h winds</p>
          </div>

        </div>
      </div>

    </>
  )
}

export default App