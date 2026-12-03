async function getWeather(city) {

    try {
        const api1 = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;


        const response1 = await fetch(api1);

        if (!response1.ok) {
            throw new Error("geocoding error");
        }

        const data1 = await response1.json();

        if (!data1.results || data1.results.length === 0) {
            throw new Error("City not found");
        }

        const location = data1.results[0];

        //const api2 = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,wind_speed_10m,precipitation`;
        const api2 = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;

        const response2 = await fetch(api2);

        if (!response2.ok) {
            throw new Error("Weather error");
        }

        const data2 = await response2.json();

        document.getElementById("temperature").textContent =
            data2.current.temperature_2m + " °C";

        document.getElementById("wind-speed").textContent =
            data2.current.wind_speed_10m + " km/h";

        document.getElementById("precipitation").textContent =
            data2.current.precipitation + " mm";

    } catch (error) {
        console.log(error.message);

    }
}

const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-city-btn");


searchButton.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city");
        return;
    }

    getWeather(city);
});

