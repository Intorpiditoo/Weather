import { IonButton, IonContent, IonHeader, IonPage, IonSearchbar, IonTitle, IonToolbar } from "@ionic/react";
import "./Search.css";
import { OpenweatherWeather } from "../interfaces/weather.interface";
import { useState } from "react";
import { getCoordinates } from "../services/weather.service";
import { getWeather } from "../services/weather.service";
import WeatherCard from "../components/WeatherCard";

const Search: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<OpenweatherWeather>();

  const fetchWeather = async () => {
    try {
      const coords = await getCoordinates(city);
      if (coords.length === 0 || !coords[0].lat || !coords[0].lon) throw new Error("No Coordinates");
      const weather = await getWeather(coords[0].lat, coords[0].lon);
      setWeather(weather);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Search</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Search</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="weather-search">
          <IonSearchbar
            placeholder="Roma"
            onIonInput={(e) => setCity(e.detail.value ? e.detail.value : "")}
          ></IonSearchbar>
          <IonButton color="dark" onClick={fetchWeather}>
            Search
          </IonButton>
        </div>

        {weather ? <WeatherCard {...weather} /> : <p>Scrivi la città di cui vuoi vedere il meteo.</p>}
      </IonContent>
    </IonPage>
  );
};

export default Search;
