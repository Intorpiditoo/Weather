import { IonContent, IonHeader, IonPage, IonSpinner, IonText, IonTitle, IonToolbar } from "@ionic/react";
import "./Dashboard.css";
import WeatherCard from "../components/WeatherCard";
import { useEffect, useRef, useState } from "react";
import { OpenweatherWeather } from "../interfaces/weather.interface";
import { getWeather } from "../services/weather.service";
import { Geolocation } from "@capacitor/geolocation";

// Posizione usata se il telefono non concede la posizione (Roma).
const DEFAULT_POSITION = { lat: 41.9102088, lon: 12.3711915 };

// Chiede la posizione al telefono; se non arriva usa quella predefinita.
const getPosition = async (): Promise<{ lat: number; lon: number; fromDevice: boolean }> => {
  try {
    const position = await Geolocation.getCurrentPosition({ timeout: 10000 });
    return { lat: position.coords.latitude, lon: position.coords.longitude, fromDevice: true };
  } catch (error) {
    // Permesso negato, GPS spento o timeout: si usa la posizione predefinita.
    console.warn("Posizione non disponibile, uso quella predefinita", error);
    return { ...DEFAULT_POSITION, fromDevice: false };
  }
};

const Dashboard: React.FC = () => {
  const effectRan = useRef(false);
  const [weather, setWeather] = useState<OpenweatherWeather>();
  const [usingDevicePosition, setUsingDevicePosition] = useState<boolean>(false);

  const fetchWeather = async () => {
    try {
      const { lat, lon, fromDevice } = await getPosition();
      const weather = await getWeather(lat, lon);
      setUsingDevicePosition(fromDevice);
      setWeather(weather);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (effectRan.current === false) fetchWeather();
    return () => {
      effectRan.current = true;
    };
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Dashboard</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Dashboard</IonTitle>
          </IonToolbar>
        </IonHeader>

        {weather && (
          <p className="ion-text-center">
            <IonText>
              {usingDevicePosition
                ? "Here's your location based weather"
                : "Location not available: showing the weather for the default position"}
            </IonText>
          </p>
        )}

        {weather ? <WeatherCard {...weather} /> : <IonSpinner name="circles"></IonSpinner>}
      </IonContent>
    </IonPage>
  );
};

export default Dashboard;
