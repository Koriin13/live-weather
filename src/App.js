import './App.css';
import { use, useState } from 'react';

const apikey = {
  key: "408859c53e03edbc67f117ef5539531e",
  base: "https://api.openweathermap.org/data/2.5/",
};


function App() {

const [search, setSearch] = useState("");
const [weather, setWeather] = useState("");

const btnClicked = () => {
  console.log(search);
  fetch(`${apikey.base}weather?q=${search}&units=metric&APPID=${apikey.key}`)
  .then(res => res.json())
  .then((result) => {
    console.log(result);
    setWeather(result)
  });
}


  return (
    <div className="App">
      <header className="App-header">
        <div>
        {/* Header */}
          <h1>Live Weather</h1>
        
        {/* Search */}
          <input type='text' placeholder='Enter Location'
             onChange={(evnt) => setSearch(evnt.target.value)}
          />

          <button onClick={btnClicked}>Search</button>

        {/* Loc */}
          <h2>{weather.name}</h2>

        {/* Current Temp */}
        <h3>{weather.main.temp}</h3>

        {/* Feels like */}
        <p>Feels Like:</p>
        <p>{weather.main.feels_like} ({weather.weather[0].description})</p>


        {/* Cond */}
          <p></p>
      </div>
      </header>
    </div>
  );
}

export default App;
