const apiKey = "1ecc0ae1d7dcc927f806d384d556fe15";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&appid=" + apiKey + "&units=metric";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const wheatherIcon = document.querySelector(".weather-icon");

searchBtn.addEventListener("click", () => {
    checkWheather(searchBox.value)
    searchBox.value="";
});


async function checkWheather(city) {
    console.log(city);
    const response = await fetch (apiUrl + "&q=" + city);
    const data = await response.json();
    console.log(data);

    document.querySelector(".city").innerText = "Weather in " + data.name;  
    document.querySelector(".temp").innerText = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerText =  data.main.humidity + "%";
    document.querySelector(".wind").innerText = data.wind.speed + " km/h";
    if(data.weather[0].main == "Clouds"){
        wheatherIcon.src =  "clouds.png";
    }else if(data.weather[0].main == "Clear"){
        wheatherIcon.src =  "clear.png";
    }else if(data.weather[0].main == "Rain"){
        wheatherIcon.src =  "rain.png";
    }else if(data.weather[0].main == "Drizzel"){
        wheatherIcon.src =  "drizzel.png";
    }else if(data.weather[0].main == "Mist"){
        wheatherIcon.src =  "mist.png";
    }
    else{
        wheatherIcon.src =  "Snow.png";
    }
}

