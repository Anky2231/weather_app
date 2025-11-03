// Weather API using OpenWeatherMap
document.getElementById("weatherBtn").addEventListener("click", getWeather);
document.getElementById("city").addEventListener("keypress", function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    
    if (!city) {
        showError("Please enter a city name");
        return;
    }

    // Show loading state
    showLoading();
    hideError();
    hideWeatherData();

    try {
        // Using a free weather API (no API key required for demo)
        // Note: For production, use OpenWeatherMap with API key
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=YOUR_API_KEY_HERE`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling.');
            } else if (response.status === 401) {
                // If API key is invalid, use demo data
                console.log('Using demo data due to API key issue');
                showDemoData(city);
                return;
            } else {
                throw new Error('Weather service unavailable. Please try again later.');
            }
        }
        
        const data = await response.json();
        displayWeatherData(data);
        
    } catch (error) {
        console.error('Weather API Error:', error);
        
        // If there's an API error, show demo data for user experience
        if (error.message.includes('City not found')) {
            showError(error.message);
        } else {
            console.log('Falling back to demo data due to API error');
            showDemoData(city);
        }
    }
}

function displayWeatherData(data) {
    console.log("Weather Data:", data);
    
    // Update weather information
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("feelsLike").textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById("humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("windSpeed").textContent = `${data.wind.speed} m/s`;
    document.getElementById("pressure").textContent = `${data.main.pressure} hPa`;
    
    // Show weather data
    showWeatherData();
}

// Demo data for testing without API key
function showDemoData(city) {
    const demoWeather = {
        'london': { temp: 15, feels_like: 14, humidity: 75, wind: 4.2, pressure: 1015, description: 'Cloudy', icon: '04d' },
        'new york': { temp: 22, feels_like: 24, humidity: 65, wind: 3.1, pressure: 1012, description: 'Sunny', icon: '01d' },
        'tokyo': { temp: 18, feels_like: 19, humidity: 70, wind: 2.5, pressure: 1013, description: 'Partly Cloudy', icon: '02d' },
        'paris': { temp: 17, feels_like: 16, humidity: 80, wind: 3.8, pressure: 1014, description: 'Light Rain', icon: '10d' },
        'delhi': { temp: 28, feels_like: 30, humidity: 55, wind: 2.0, pressure: 1010, description: 'Clear', icon: '01d' },
        'sydney': { temp: 20, feels_like: 21, humidity: 68, wind: 4.5, pressure: 1016, description: 'Mostly Sunny', icon: '01d' }
    };
    
    const cityLower = city.toLowerCase();
    const weather = demoWeather[cityLower] || { 
        temp: 20, 
        feels_like: 21, 
        humidity: 65, 
        wind: 3.0, 
        pressure: 1013, 
        description: 'Clear', 
        icon: '01d' 
    };
    
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
    document.getElementById("cityName").textContent = `${city.charAt(0).toUpperCase() + city.slice(1)} (Demo Data)`;
    document.getElementById("temperature").textContent = `${weather.temp}°C`;
    document.getElementById("description").textContent = weather.description;
    document.getElementById("feelsLike").textContent = `${weather.feels_like}°C`;
    document.getElementById("humidity").textContent = `${weather.humidity}%`;
    document.getElementById("windSpeed").textContent = `${weather.wind} m/s`;
    document.getElementById("pressure").textContent = `${weather.pressure} hPa`;
    
    showWeatherData();
}

// Helper functions for UI state management
function showLoading() {
    document.getElementById("loading").style.display = 'block';
}

function hideLoading() {
    document.getElementById("loading").style.display = 'none';
}

function showWeatherData() {
    hideLoading();
    document.getElementById("weatherData").style.display = 'block';
}

function hideWeatherData() {
    document.getElementById("weatherData").style.display = 'none';
}

function showError(message) {
    hideLoading();
    hideWeatherData();
    document.getElementById("error").textContent = message;
    document.getElementById("error").style.display = 'block';
}

function hideError() {
    document.getElementById("error").style.display = 'none';
}

// Initialize with a default city
window.addEventListener('load', function() {
    document.getElementById("city").focus();
});