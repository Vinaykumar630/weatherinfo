const loadTemperatureData = () => {
    const key = "a1d9c445802e1d4ceb6f9b29e5cb97cd";
    const inputValue = document.getElementById('input-value');
    console.log(inputValue.value)
    const weatherStatus = document.getElementById('weather-status');

    if (inputValue.value.trim() === '') {
        weatherStatus.innerHTML = `<p class="text-warning">Please enter a city name.</p>`;
        return;
    }

    const city = inputValue.value.trim();
    inputValue.value = '';
    weatherStatus.innerHTML = '';

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}`)
        .then(res => {
            if (!res.ok) {
                throw new Error('City not found');
            }
            return res.json();
        })
        .then(data => displayTemperature(data))
        .catch(err => {
            weatherStatus.innerHTML = `<p class="text-danger">⚠️ ${err.message}</p>`;
        });
};

const displayTemperature = (data) => {
    const weatherStatus = document.getElementById('weather-status');
    const weatherInfo = document.createElement('div');

    const sunriseTime = new Date(data.sys.sunrise * 1000);
    const sunsetTime = new Date(data.sys.sunset * 1000);

    const formatTime = date => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    weatherInfo.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="weather icon">
        <h1 id="city-name">${data.name}</h1>
        <h3><span id="celcius-number">${(data.main.temp - 273.15).toFixed(2)}</span>&deg;C</h3>
        <h4 class="lead">Sunrise: ${formatTime(sunriseTime)}</h4>
        <h4 class="lead">Sunset: ${formatTime(sunsetTime)}</h4>
    `;

    weatherStatus.appendChild(weatherInfo);
};
