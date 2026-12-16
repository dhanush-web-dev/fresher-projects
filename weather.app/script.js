// OpenWeatherMap current weather API
const API_KEY = "83dfea3cc0ddc1a369955289f488566b";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("city-input");
const resultBox = document.querySelector(".result");

async function getWeatherData(city) {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=imperial`;
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
        if (response.status === 404) throw new Error("City not found");
        if (response.status === 401) throw new Error("Invalid API key");
        throw new Error(data.message || "Something went wrong");
    }
    return data;
}

async function searchCity() {
    const city = cityInput.value.trim();

    if (!city) {
        showError("Enter a city name");
        return;
    }

    showLoading();

    try {
        const data = await getWeatherData(city);
        showWeatherData(data);
    } catch (err) {
        console.error(err);
        showError(err.message === "Failed to fetch" ? "Check your internet connection" : err.message);
    }
}

function setText(id, value) {
    document.getElementById(id).innerText = value;
}

function showWeatherData(weatherData) {
    setText("city-name", weatherData.name);
    setText("weather-type", weatherData.weather[0].main);
    setText("temp", Math.round(weatherData.main.temp));
    setText("min-temp", Math.round(weatherData.main.temp_min));
    setText("max-temp", Math.round(weatherData.main.temp_max));
    playEntrance();
}

function showLoading() {
    setText("city-name", "Searching...");
    setText("weather-type", "-------");
}

function showError(message) {
    setText("city-name", message);
    setText("weather-type", "-------");
    setText("temp", "--------");
    setText("min-temp", "--------");
    setText("max-temp", "-------");
    playEntrance();
}

// Fade the result in each time it updates
function playEntrance() {
    resultBox.animate(
        [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 450, easing: "ease-out" }
    );
}

// Press Enter to search
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") searchCity();
});