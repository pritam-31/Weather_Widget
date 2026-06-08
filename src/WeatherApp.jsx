import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import "./App.css";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Jharsuguda",
        feelsLike: 33.19,
        temp: 34.06,
        tempMax: 34.06,
        tempMin: 34.06,
        humidity: 29,
        weather: {
            main: "Haze",
            description: "haze",
            icon: "01d"
        }
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div
            style={{
                textAlign: "center",
                minHeight: "100vh",
                padding: "20px"
            }}
        >
            <h1
                style={{
                    fontSize: "3rem",
                    fontWeight: "800",
                    background: "linear-gradient(135deg, #fff 0%, #e0d7ff 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    marginBottom: "20px",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
                    letterSpacing: "-0.5px"
                }}
            >
                Weather-App by Ptm
            </h1>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}
