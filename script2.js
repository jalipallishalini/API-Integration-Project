async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const result = document.getElementById("result");
  const loading = document.getElementById("loading");

  if (!city) {
    alert("Enter city name");
    return;
  }

  try {
    loading.innerText = "Loading...";
    result.innerHTML = "";

    // ✅ Get coordinates
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geoRes.json();

    console.log("Geo Data:", geoData); // DEBUG

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found");
    }

    const latitude = geoData.results[0].latitude;
    const longitude = geoData.results[0].longitude;
    const name = geoData.results[0].name;

    // ✅ Get weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

    console.log("Weather Data:", weatherData); // DEBUG

    if (!weatherData.current_weather) {
      throw new Error("Weather data not available");
    }

    loading.innerText = "";

    result.innerHTML = `
      <h2>${name}</h2>
      <p>🌡 Temperature: ${weatherData.current_weather.temperature}°C</p>
      <p>💨 Wind Speed: ${weatherData.current_weather.windspeed} km/h</p>
    `;
  } catch (error) {
    loading.innerText = "";
    result.innerHTML = `<p style="color:red;">${error.message}</p>`;
    console.error("Error:", error);
  }
}