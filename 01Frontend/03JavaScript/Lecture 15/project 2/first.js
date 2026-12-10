// http://api.weatherapi.com/v1/current.json?key=bf52f68a015145a2ad5133216263006&q=London&aqi=no
// const Container = document.querySelector('.weather-card');
// const literoot = document.querySelector('.details-grid')

const searchBtn = document.querySelector('#search-btn');
const cityInput = document.querySelector('.city-input')
const rootContainer = document.querySelector('#root')

searchBtn.addEventListener('click',async ()=>{
    const cityname = cityInput.value.trim();

    if(!cityname){
        rootContainer.innerHTML = `<p style="color: #ff4d4d; text-align: center;">Please enter a city name!</p>`;
        return;
    }


    try{

        const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=bf52f68a015145a2ad5133216263006&q=${cityname}&aqi=no`);

        if (!response.ok) {
            rootContainer.innerHTML = `<p style="color: #ff4d4d; text-align: center;">City not found! Please check the spelling.</p>`;
            return;
        }

        const data = await response.json();

        rootContainer.innerHTML = `
            <div class="weather-card">
                <h2 class="city-name">${data.location.name}, ${data.location.country}</h2>
                <img src="${data.current.condition.icon}" alt="Weather Icon" class="weather-icon">
                <div class="temperature">${data.current.temp_c}°C</div>
                <div class="description">${data.current.condition.text}</div>
            </div>
            
            <div class="details-grid" stye="display: flex;">
                <div class="detail-box">
                    <span class="detail-label">Humidity</span>
                    <span class="detail-value">${data.current.humidity}%</span>
                </div>
                <div class="detail-box">
                    <span class="detail-label">Wind Speed</span>
                    <span class="detail-value">${data.current.wind_kph} km/h</span>
                </div>
                <div class="detail-box">
                    <span class="detail-label">Pressure</span>
                    <span class="detail-value">${data.current.pressure_mb} hPa</span>
                </div>
                <div class="detail-box">
                    <span class="detail-label">Feels Like</span>
                    <span class="detail-value">${data.current.feelslike_c}°C</span>
                </div>
            </div>`
        ;

    }

    catch (error){
        rootContainer.innerHTML = `<p style="color: #ff4d4d; text-align: center;">Something went wrong. Try again later!</p>`;
    }
});