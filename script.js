
// 1. WEATHER DATA 

const cities = {

    "new york": {
        city: "New York",
        temperature: 20,
        condition: "Partly Cloudy",
        humidity: 15,
        wind: 10
    },

    "london": {
        city: "London",
        temperature: 10,
        condition: "Sunny",
        humidity: 20,
        wind: 25
    },

    "paris": {
        city: "Paris",
        temperature: -5,
        condition: "Cloudy",
        humidity: 10,
        wind: 5
    },

    "islamabad": {
        city: "Islamabad",
        temperature: 22,
        condition: "Rainy",
        humidity: 75,
        wind: 10
    },

    "karachi": {
        city: "Karachi",
        temperature: 18,
        condition: "Clear",
        humidity: 35,
        wind: 8
    }

};

// 2. DEFAULT WEATHER DATA

let weatherData = cities["new york"];

// 3. TEMPERATURE UNIT

let unit = "C";

function convertTemp(celsius) {

    if (unit === "F") {

        return Math.round((celsius * 9 / 5) + 32);

    }

    return celsius;

}

// 4. WEATHER ICON FUNCTION

function getWeatherIcon(condition) {

    const icons = {

        "Sunny": "☀️",
        "Cloudy": "☁️",
        "Rainy": "🌧️",
        "Partly Cloudy": "🌤️",
        "Snowy": "❄️",
        "Clear": "🌞"

    };

    return icons[condition] || "🌡️";

}

// 5. SEVEN-DAY FORECAST DATA

const forecastDays = [

    { day: "Monday", temperature: 26, condition: "Sunny" },
    { day: "Tuesday", temperature: 25, condition: "Cloudy" },
    { day: "Wednesday", temperature: 22, condition: "Rainy" },
    { day: "Thursday", temperature: 24, condition: "Partly Cloudy" },
    { day: "Friday", temperature: 29, condition: "Sunny" },
    { day: "Saturday", temperature: 27, condition: "Cloudy" },
    { day: "Sunday", temperature: 23, condition: "Rainy" }

];

// 6. RENDER CURRENT WEATHER

function renderCurrentWeather(data) {

    document.getElementById("cityName").textContent =
        data.city;

    document.getElementById("temperature").textContent =
        convertTemp(data.temperature) + "°" + unit;

    document.getElementById("weatherCondition").textContent =
        data.condition + " " + getWeatherIcon(data.condition);

    document.getElementById("humidity").textContent =
        data.humidity + "%";

    document.getElementById("windSpeed").textContent =
        data.wind + " km/h";

}

// 7. RENDER SEVEN-DAY FORECAST

function renderForecast(days) {

    const forecastContainer =
        document.getElementById("forecastContainer");

    forecastContainer.innerHTML = "";

    days.forEach(function(day) {

        const forecastCard = `

            <div class="card">

                <div class="card-body">

                    <h3 class="card-title">
                        ${day.day}
                    </h3>

                    <div class="card-icon">
                        ${getWeatherIcon(day.condition)}
                    </div>

                    <p class="card-text">
                        ${day.condition}
                    </p>

                    <h4>
                        ${convertTemp(day.temperature)}°${unit}
                    </h4>

                </div>

            </div>

        `;

        forecastContainer.innerHTML += forecastCard;

    });

}

// 8. SEARCH CITY FUNCTIONALITY

const searchForm =
    document.getElementById("searchForm");

const cityInput =
    document.getElementById("cityInput");

const errorMessage =
    document.getElementById("errorMessage");


searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredCity =
        cityInput.value.trim().toLowerCase();


    // Check empty input

    if (enteredCity === "") {

        errorMessage.textContent =
            "Please enter a city name!";

        return;

    }


    // Check whether city exists

    if (cities[enteredCity]) {

        errorMessage.textContent = "";

        weatherData = cities[enteredCity];

        renderCurrentWeather(weatherData);

        renderForecast(forecastDays);

    }

    else {

        errorMessage.textContent =
            "City not found! Please try another city.";

    }


    cityInput.value = "";

});

// 9. CELSIUS / FAHRENHEIT TOGGLE

const unitToggle =
    document.getElementById("unitToggle");


unitToggle.addEventListener("click", function() {

    unit = unit === "C" ? "F" : "C";

    renderCurrentWeather(weatherData);

    renderForecast(forecastDays);

    unitToggle.textContent =
        unit === "C" ? "Switch to °F" : "Switch to °C";

});

// 10. INITIAL RENDER

renderCurrentWeather(weatherData);

renderForecast(forecastDays);
