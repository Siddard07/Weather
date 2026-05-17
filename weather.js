const button=document.getElementById('button');
button.addEventListener('click',async () => {
    try{
    const city=document.getElementById('city').value;
    const myapi='6d163b3f796858bcbc7ef5898235bf7d';
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${myapi}&units=metric`;
    const response=await fetch(url);
    const data=await response.json();
    console.log(data);
    console.log(data.main);
    console.log(data.main.temp);
    document.getElementById('cityname').textContent=data.name;
    document.getElementById('temp').innerText =
           Math.round (data.main.temp);
    let iconCode = data.weather[0].icon;
    let iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById("weather_img").src = iconUrl;   
    
    document.getElementById('speed').textContent=data.wind.speed;
    document.getElementById('humid').innerText=data.main.humidity+"%";
    document.querySelector('.condition-label').textContent=data.weather[0].description;
    document.querySelector('.direction').textContent = `direction ${data.wind.deg} degrees`;
    console.log(data);
    }
    catch{
        console.log('error');
    }
});