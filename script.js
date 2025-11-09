const apiKey = "6ec5ca3cbd22e8ffa30fb69045c4a913"; // ✅ your real key

document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherInfo = document.getElementById("weatherInfo");

  if (!city) {
    weatherInfo.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  console.log("Fetching from:", url);

  try {
    const res = await fetch(url);

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Unable to fetch weather data");
    }

    const data = await res.json();
    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherInfo.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <img src="${icon}" alt="${data.weather[0].description}">
      <p class="temp">${data.main.temp}°C</p>
      <p class="desc">${data.weather[0].description}</p>
      <p>🌡️ Min: ${data.main.temp_min}°C | Max: ${data.main.temp_max}°C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬️ Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    weatherInfo.innerHTML = `<p style="color: #ffcccc;">Error: ${error.message}</p>`;
  }
}
