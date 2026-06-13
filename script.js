const API_KEY = "252412085d9a4019398684d9ad131cbd";

const chart = new Chart(
document.getElementById("tempChart"),
{
type:"line",
data:{
labels:["Now","+1h","+2h","+3h","+4h","+5h"],
datasets:[{
label:"Temperature °C",
data:[22,24,26,25,27,26],
borderWidth:3,
tension:.4
}]
},
options:{
responsive:true
}
}
);

async function getWeather(){

const city =
document.getElementById("cityInput").value;

if(city===""){
alert("Enter city name");
return;
}

try{

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
);

const data = await response.json();

if(data.cod != 200){
alert("City not found");
return;
}

document.getElementById("city").innerText =
data.name;

document.getElementById("temp").innerText =
Math.round(data.main.temp)+"°C";

document.getElementById("description").innerText =
data.weather[0].description;

document.getElementById("humidity").innerText =
data.main.humidity+"%";

document.getElementById("wind").innerText =
data.wind.speed+" km/h";

document.getElementById("pressure").innerText =
data.main.pressure+" hPa";

document.getElementById("feels").innerText =
Math.round(data.main.feels_like)+"°C";

updateIcon(data.weather[0].main);
updateBackground(data.weather[0].main);

}
catch(error){
console.log(error);
alert("Weather API Error");
}
}

function updateIcon(weather){

const icon =
document.querySelector(".weather-icon");

if(weather==="Clear") icon.innerHTML="☀️";
else if(weather==="Clouds") icon.innerHTML="☁️";
else if(weather==="Rain") icon.innerHTML="🌧️";
else if(weather==="Thunderstorm") icon.innerHTML="⛈️";
else if(weather==="Snow") icon.innerHTML="❄️";
else icon.innerHTML="🌤️";

}

function updateBackground(weather){

const bg =
document.querySelector(".background");

if(weather==="Clear"){

bg.style.background=
"linear-gradient(135deg,#38bdf8,#2563eb,#1e3a8a)";

}
else if(weather==="Clouds"){

bg.style.background=
"linear-gradient(135deg,#94a3b8,#64748b,#334155)";

}
else if(weather==="Rain"){

bg.style.background=
"linear-gradient(135deg,#0f172a,#334155,#475569)";

}
else if(weather==="Thunderstorm"){

bg.style.background=
"linear-gradient(135deg,#020617,#000,#0f172a)";

}
}

window.onload=()=>{

document.getElementById("cityInput").value="Varanasi";
getWeather();

};