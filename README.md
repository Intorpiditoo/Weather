# Weather

App mobile per il meteo, realizzata nel modulo Mobile dell'ITS. Mostra il meteo attuale della
posizione del telefono e permette di cercare qualsiasi città per nome. È fatta con Ionic
React e Capacitor, quindi gira nel browser e può diventare un'app Android o iOS.

## Schermate

<p>
  <img src="docs/screenshots/dashboard.png" width="250" alt="Dashboard">
  <img src="docs/screenshots/search.png" width="250" alt="Ricerca per citta">
</p>

## Il mio lavoro

Sono partito dal template a schede di Ionic e l'ho sostituito con l'app:

- **Dashboard:** all'apertura chiede la posizione al telefono e ne mostra il meteo. Se il
  permesso viene negato o il GPS non risponde, usa una posizione predefinita e lo dice.
- **Search:** cerca una città, ne ricava le coordinate con il geocoding di OpenWeather e mostra il
  meteo di quel punto.
- **WeatherCard:** componente riusato dalle due pagine, con città, icona, condizione, data,
  temperatura, temperatura percepita, vento, umidità e pressione.
- **weather.service.ts:** chiamate HTTP con il plugin nativo di Capacitor, conversione da Kelvin a
  gradi Celsius, del vento da m/s a km/h e del timestamp in data leggibile.
- **Tipi TypeScript** per le risposte dell'API in `src/interfaces`.

## Tecnologie

Ionic React, React, TypeScript, Capacitor (HTTP e Geolocation), Vite, API OpenWeather.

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

Per la posizione, in `android/app/src/main/AndroidManifest.xml` vanno aggiunti i permessi
`ACCESS_COARSE_LOCATION` e `ACCESS_FINE_LOCATION`. Nel browser la posizione la chiede il browser
stesso.

## Struttura

```
src/
  pages/Dashboard.tsx        meteo della posizione del telefono
  pages/Search.tsx           ricerca per città
  components/WeatherCard.tsx scheda con i dati meteo
  services/weather.service.ts chiamate a OpenWeather e conversioni
  interfaces/                tipi delle risposte dell'API
```

## Possibili miglioramenti

- Mostrare un messaggio all'utente quando la città non viene trovata, oggi l'errore resta solo
  nella console.
