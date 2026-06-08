import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from "react";


export default function SearchBox({ updateInfo }) { // "updateInfo" => thsi is a props, from [ WeatherInfo ];

    let [ city, setCity ] = useState("");
    let [ error, setError ] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "3939f73fa67c98fe0d6a51661f76b8de";

    let getWeatherInfo = async (queryCity) => {
        let response = await fetch(`${API_URL}?q=${queryCity}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();

        if (!response.ok || !jsonResponse.main || !jsonResponse.weather?.length) {
            throw new Error(jsonResponse.message || "Weather data not found");
        }

        return {
            city: jsonResponse.name,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0],
        };
    };


    let handleChange = (event) => {
        let newValue = event.target.value;
        setCity(newValue);
        if (error) {
            setError(false);
        }
    };

    let handleSubmit = async (event) => {
        event.preventDefault();
        let trimmedCity = city.trim();

        if (!trimmedCity) {
            setError(true);
            return;
        }

        try{
            let newInfo = await getWeatherInfo(trimmedCity);
            updateInfo(newInfo);
            setCity("");
            setError(false);
        } catch {
            setError(true);
        }
        
    };

    return(
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField 
                    id="city" 
                    label="City Name" 
                    variant="outlined" 
                    required 
                    value={city}
                    onChange={handleChange}
                />
                <br />
                <br />
                <Button variant="contained" type="submit">
                    Search
                </Button>
            { error && <p style={{color: "red"}}>No such place exists!</p> }
            </form>
        </div>
    );
};
