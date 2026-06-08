import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WbTwilightIcon from '@mui/icons-material/WbTwilight';

export default function InfoBox({ info }) {
    const HOT_URL =
        "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL =
        "https://images.unsplash.com/photo-1672199013162-03288199eaae?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL =
        "https://images.unsplash.com/photo-1662243743990-392724a2f485?q=80&w=1718&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const cardImage = info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL;
    const WeatherIcon = info.humidity > 80 ? ThunderstormIcon : info.temp > 15 ? SunnyIcon : AcUnitIcon;

    const weatherStats = [
        { label: "Temperature", value: `${info.temp} deg C`, icon: <DeviceThermostatIcon /> },
        { label: "Humidity", value: `${info.humidity}%`, icon: <WaterDropIcon /> },
        { label: "Min Temp", value: `${info.tempMin} deg C`, icon: <TrendingDownIcon /> },
        { label: "Max Temp", value: `${info.tempMax} deg C`, icon: <TrendingUpIcon /> }
    ];

    return (
        <div className="InfoBox">
            <div className="cardContainer">
                <Card className="weatherCard">
                    <CardMedia
                        className="weatherCardMedia"
                        image={cardImage}
                        title={`${info.city} weather`}
                    />
                    <CardContent className="weatherCardContent">
                        <div className="weatherCardHeader">
                            <div>
                                <Typography gutterBottom variant="h4" component="h2" className="weatherCity">
                                    {info.city}
                                </Typography>
                                <Typography variant="body1" className="weatherDescription">
                                    {info.weather.description}
                                </Typography>
                            </div>
                            <div className="weatherIconWrap">
                                <WeatherIcon fontSize="large" />
                            </div>
                        </div>

                        <div className="weatherHero">
                            <Typography variant="h2" component="p" className="weatherTemp">
                                {Math.round(info.temp)} deg
                            </Typography>
                            <Chip
                                className="weatherChip"
                                icon={<WbTwilightIcon />}
                                label={`Feels like ${Math.round(info.feelsLike)} deg C`}
                            />
                        </div>

                        <div className="weatherStatsGrid">
                            {weatherStats.map((stat) => (
                                <div className="weatherStatCard" key={stat.label}>
                                    <span className="weatherStatIcon">{stat.icon}</span>
                                    <div>
                                        <p className="weatherStatLabel">{stat.label}</p>
                                        <p className="weatherStatValue">{stat.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Typography variant="body1" className="weatherSummary">
                            Weather looks <b>{info.weather.main}</b> in <i>{info.city}</i> right now.
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
