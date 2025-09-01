let citynam = document.querySelector('.cityname');
let calcuis = document.querySelector('.cal');
let humidity = document.querySelector('.hum');
let wind = document.querySelector('.winds');
let sunrise = document.querySelector('.sunr');
let sunset = document.querySelector('.suns');
let pressure = document.querySelector('.pres');
let cloud = document.querySelector('.cloudc');
let search = document.querySelector('.searchbox');
let background = document.querySelector('apidetail');

function click(value) {
    let pas = '931d9a0688d73e3af0451ed87dcfe233';
    let fetc = `https://api.openweathermap.org/data/2.5/weather?q=${value}&units=metric&appid=${pas}`;
    fetch(fetc)
        .then((data) => {
            return data.json();
        })
        .then((data1) => {
            console.log(data1);
            update(data1)


        })
        .catch((error) => {
            // alert("sorry data not found");
            click("Bhopal");
        })
}


function update(data1) {
    citynam.innerText = data1.name;
    calcuis.innerText = data1.main.temp;
    humidity.innerHTML = data1.main.humidity + '%';
    wind.innerHTML = data1.wind.speed + ' ' + 'km/hr';
    pressure.innerHTML = data1.main.pressure + " mBar";
    cloud.innerHTML = data1.weather[0].description;

    //sunrise
    let hour = data1.sys.sunrise;
    sunrise.innerHTML = Math.floor(hour / (1000 * 60 * 60 * 60)) +
        ":" + Math.floor(hour / (1000 * 60)) % 60 + " am";

    // sunset
    let hours = data1.sys.sunset;
    sunset.innerHTML = Math.floor(hours / (1000 * 60 * 60 * 60)) +
        ":" + Math.floor(hours / (1000 * 60)) % 60 + " pm";



}



click("Bhopal");
let buttom = document.querySelector('.button');
buttom.addEventListener('click', () => {
    if (search != '') click(search.value);
    search.value = "";
})