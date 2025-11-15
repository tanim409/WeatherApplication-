const apiKey = `5423ca68a25230f1a506e94f5c9b127a`;
const url = `https://api.openweathermap.org/data/2.5/weather?appid=${apiKey}&units=metric`;
const btn = document.querySelector("button");
let msgBox = document.querySelector(".error");

async function getWeather(cityname) {
  const response = await fetch(url + `&q=${cityname}`);

  if (response.status === 404) {
    msgBox.style.display = "block";
    document.querySelector(".part").style.display = "none";
    return;
  } else {
    const data = await response.json();
    const weatherIcon = document.querySelector(".weatherIcon");
    console.log(data);
    console.log(cityname);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".cel").innerHTML = Math.round(data.main.temp) + "℃";
    document.querySelector(".speed").innerHTML = data.wind.speed;
    document.querySelector(".percentage").innerHTML = data.main.humidity;
    const weat = data.weather[0].main;

    if (weat === "Rain") {
      weatherIcon.src = "images/rainy-day.png";
    } else if (Math.round(data.main.temp) <= 10) {
      weatherIcon.src = "images/snow.png";
    } else if (Math.round(data.main.temp) >= 25) {
      weatherIcon.src = "images/sun.png";
    } else if (
      Math.round(data.main.temp) >= 11 &&
      Math.round(data.main.temp) <= 24
    ) {
      weatherIcon.src = "images/cloudy.png";
    }
    msgBox.style.display = "none";
    document.querySelector(".part").style.display = "block";
  }
}
btn.addEventListener("click", () => {
  const cityname = document.querySelector("input").value;
  getWeather(cityname);
});
