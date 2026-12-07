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
        const api2 = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;

        const response2 = await fetch(api2);

        if (!response2.ok) {
            throw new Error("Weather error");
        }

        const data2 = await response2.json();
        const temperature = document.getElementById("temperature")
        temperature.textContent = data2.current.temperature_2m + " °C";
        const wind = document.getElementById("wind-speed");
        wind.textContent = data2.current.wind_speed_10m + "Km/h"
        const precipitation = document.getElementById("precipitation")
        precipitation.textContent = data2.current.precipitation + "mm";

          tips(
    data2.current.temperature_2m,
    data2.current.wind_speed_10m,
    data2.current.precipitation
);
  

    } catch (error) {
        console.log(error.message);
    }

     // getWeather(city)
  
}

function tips(temp, wind, precip)
{
    const tips = document.querySelector("#tips-id")
    if(temp <= 2)
    {
        tips.textContent = "Risque de gel : protéger les plantes fragiles.";
    }
    else if(temp >= 35)
    {
        tips.textContent = "Forte chaleur : surveiller l'hydratation des plantes.";
    }
    else if(wind >= 40)
    {
        tips.textContent = "Vent fort : mettre les plantes fragiles à l'abri.";
    }
    else if(precip > 0)
    {
        tips.textContent = "Risque de pluie : réduire l'arrosage extérieur.";
    }
    else
        tips.textContent = "Conditions normales : maintenir l'arrosage habituel.";
}

const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-city-btn");

searchButton.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "")
        return;
    getWeather(city)

});