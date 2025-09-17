require('dotenv').config();

function getWeather() {
    const apiKey = "your actual api key";
    const city = document.getElementById('city').value;
    if (!city) {
        alert('Please enter a city');
        return;
    }
    const weatherUrl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    fetch(weatherUrl)
        .then(response => response.json())
        .then(data => {
            showWeather(data);
        })
        .catch(error => {
            console.log('and error has ocurred' , error);
            alert('an error has ocurred please try again')
        })

}
function showWeather(data){
    const temp = document.getElementById('temp');
    const info = document.getElementById('info');
    const icon = document.getElementById('icon');

    icon.innerHTML = ""
    info.innerHTML = ""
    temp.innerHTML = ""

    if(data.cod === "404") {
        info.innerHTML = `<p>there was an error</p>`
    } else {
        const cityName = data.name;
        const temperature = Math.floor(data.main.temp - 273.15) ;
        const actualTemp = `${temperature}C°`
        const image = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${image}@4x.png`;
        

        const cityNameHtml = `<p> ${cityName}</p>`;
        const temperatureHtml = `<p>${actualTemp}</p>`;
        

        icon.src= iconUrl;
        info.innerHTML = cityNameHtml;
        temp.innerHTML = temperatureHtml;


        icon.style.display = "inline-block";
    


    }
}
