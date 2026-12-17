# Weather

App mobile per il meteo, realizzata nel modulo Mobile dell'ITS. Mostra il meteo attuale di una
posizione predefinita e permette di cercarne un'altra per nome della città. È fatta con Ionic
React e Capacitor, quindi gira nel browser e può diventare un'app Android o iOS.

## Il mio lavoro

Sono partito dal template a schede di Ionic e l'ho sostituito con l'app:

- **Dashboard:** all'apertura carica il meteo di una posizione fissa e mostra un indicatore di
  caricamento finché arrivano i dati.
- **Search:** cerca una città, ne ricava le coordinate con il geocoding di OpenWeather e mostra il
  meteo di quel punto.
- **WeatherCard:** componente riusato dalle due pagine, con città, icona, condizione, data,
  temperatura, temperatura percepita, vento, umidità e pressione.
- **weather.service.ts:** chiamate HTTP con il plugin nativo di Capacitor, conversione da Kelvin a
  gradi Celsius e del timestamp in data leggibile.
- **Tipi TypeScript** per le risposte dell'API in `src/interfaces`.

## Tecnologie

Ionic React, React, TypeScript, Capacitor, Vite, API OpenWeather.

## Avvio

Serve Node.js 20 o più recente e una chiave gratuita di
[OpenWeather](https://home.openweathermap.org/api_keys).

```bash
npm install
cp .env.example .env    # poi incolla la chiave in VITE_OPENWEATHER_API_KEY
npm run dev             # apre l'app su http://localhost:5173
```

Il file `.env` è escluso da Git, così la chiave non finisce nel repository.

Per provarla come app Android:

```bash
npm install @capacitor/android
npm run build
npx cap add android
npx cap open android    # apre il progetto in Android Studio
```

## Struttura

```
src/
  pages/Dashboard.tsx        meteo della posizione predefinita
  pages/Search.tsx           ricerca per città
  components/WeatherCard.tsx scheda con i dati meteo
  services/weather.service.ts chiamate a OpenWeather e conversioni
  interfaces/                tipi delle risposte dell'API
```

## Possibili miglioramenti

- Usare la posizione reale del telefono nella Dashboard al posto delle coordinate fisse.
- La velocità del vento arriva dall'API in metri al secondo ma è mostrata come km/h: va
  moltiplicata per 3,6.
- Mostrare un messaggio all'utente quando la città non viene trovata, oggi l'errore resta solo
  nella console.
