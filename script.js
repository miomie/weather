const current = document.querySelector('.current')
const forecast = document.querySelector('.forecast')
const renderCurrent = (data) => {
    const template = `
        <div class="top">
            <p>${data.city.name}</p>
            <p>${new Date().toLocaleTimeString()}</p>
        </div>
        <div class="middle">
            <img src="http://openweathermap.org/img/wn/${data.list[0].weather[0].icon}.png" alt="">
            <p>${data.list[0].weather[0].main}</p>
            <p>${Math.round(data.list[0].main.temp)}°C</p>
        </div>
        <div class="bottom">
            <div class="left">
                <p>Speed</p>
            </div>
            <div class="right">
                <p>${data.list[0].wind.speed} m/s</p>
            </div>
        </div>`
    current.innerHTML = template
}
const renderForecast = (data) => {
    for(let i = 0; i < 40; i += 8 ){
        const template = `
        <div class="row">
            <div class="left">
                <p>${new Date(data.list[i].dt * 1000).toLocaleDateString()}</p>
                <p>${new Date().toLocaleTimeString()}</p>
            </div>
            <div class="center">
                <img src="http://openweathermap.org/img/wn/${data.list[i].weather[0].icon}.png" alt="">
            </div>
            <div class="right">
                <p>${Math.round(data.list[i].main.temp)}°C</p>
            </div>
        </div>`
    forecast.innerHTML += template
    }
}
fetch('https://api.openweathermap.org/data/2.5/forecast?q=Minsk&appid=a94d0a5ac08570add4b47b8da933f247&units=metric')
.then((response) =>  response.json())
.then((data) => {
    renderCurrent(data)
    renderForecast(data)
})