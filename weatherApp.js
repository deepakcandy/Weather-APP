// collecting images and put imside the array;
let images =[
  './weatherAppSRD/thunder.jpg.jpg',
  './weatherAppSRD/snow.jpg.jpg',
  './weatherAppSRD/rain.jpg.jpg',
  './weatherAppSRD/mist.jpg.jpg',
  './weatherAppSRD/clouds.jpg.jpg',
  './weatherAppSRD/clear.jpg.jpg'
];

function updateClock(){
 let today = new Date();
 let days = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
 let months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
 let day = days[today.getDay()];
 let month = months[today.getMonth()];
 let date = today.getDate();
 let year = today.getFullYear();

 let min = today.getMinutes();
 let hour = today.getHours();
 let ampm = hour >=12 ? "PM" : "AM";
  hour = hour%12 || 12  

  document.getElementById("date").innerText = `${day}  ${date}  ${month}  ${year} • ${hour}:${min}:${ampm}`;
}
setInterval(updateClock,1000)
updateClock();
 
 // use a script tag or an external JS file
 document.addEventListener("DOMContentLoaded", (event) => {
  // gsap.registerPlugin(ScrollTrigger)
  // gsap code here!
  gsap.from(".app-name",{
    y:-70,
    ease:"bounce",
    duration:1.5
  })
  gsap.from(".list-item",{
    y:-60,
    ease:"bounce",
    duration:2,
    stagger:1
  })
  gsap.fromTo('#second-logo',{
    x:-1000,
    duration:20,
    repeat:-1
  },{
    x:400,
    duration:20,
    opacity:0,
    repeat:-1,
    ease:'exp.inOut'
  })
  gsap.fromTo('#second-logo1',{
     x:-1000,
    y:-500,
     duration:20,
     repeat:-1
  },{
    x:0,
    duration:20,
    opacity:0,
    repeat:-1,
    ease:'exp.inOut'
  })
 gsap.fromTo('#second-logo2',{
  x:-1000,
  y:-600,
  duration:20,
  repeat:-1
 },{
  x:-100,
  duration:20,
  opacity:0,
  repeat:-1,
    ease:'exp.inOut'
 })
 gsap.fromTo('#second-logo3',{
  x:-1000,
  y:-400,
  duration:20,
  repeat:-1
 },{
   x:-200,
   duration:20,
   opacity:0,
   repeat:-1,
    ease:'exp.inOut'
 })

 });


        var typed = new Typed('#element', {
      strings: ['Live weather updates for your city',`Check todays weather in seconds`,`Your daily weather clear and accurate`],
      typeSpeed: 35,
      startDelay:500,
      backDelay:1000,
      backSpeed:30,
      loop:true,
      showCursor:false,
      smooth:true
    });

// getting id from html
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusText = document.getElementById("status");

// addEventListener()
searchBtn.addEventListener("click",searchByCity);
cityInput.addEventListener("keypress",(e)=>{
    if(e.key === "Enter") searchByCity();
})

// searchByCity()
function searchByCity(){
    try{
    const city = cityInput.value;
    if(!city){
     alert("** PLEASE MENTION CITY NAME **");
     return;      
    }
    fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=a57f484f6e796700ae427c2aabdcb2dc`);
}
 catch(error){
    console.log(error.message);
 }
}

// geoLocation ADD here ->
window.addEventListener("load",()=>{
    if(!navigator.geolocation){
        statusText.innerText = "Geolocation Not Support";
        return;
    }
    statusText.innerText = "Detecting Your Location ...";
    navigator.geolocation.getCurrentPosition(
        position =>{
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const acc = position.coords.accuracy;
            console.log(lat);
            console.log(lon);
           console.log(acc);
           if(acc > 50000){
            statusText.innerText = "can you please try search box accurcy over 40k/m";
            return;
           }
            fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=a57f484f6e796700ae427c2aabdcb2dc`);
          },
          error =>{
             statusText.innerText = "Location Permission Denied";
          }       
    )
})

// common fetch function
async function fetchWeather(url){
    try{
        statusText.innerText = "Loading Weather ...";
        const res = await fetch(url);
        if(!res.ok){
            throw new Error(`HTTP ERROR :: ${res.status}`);
        }
        const data = await res.json();
        if(data.cod !== 200){
            throw new Error(`DATA JS OBJ ERROR :: ${data.message}`);
        }
       showWeather(data);
       statusText.innerText = "";
    }
    catch(error){
        statusText.innerText = error.message;
    }
}

// function bgImage(bgImageCondition){
//   let parent = document.getElementById("pp");

//   switch(bgImageCondition){
   
//     case "Clear":{
//       parent.style.backgroundImage="url('./weatherAppSRD/clear.jpg')";
//       break;
//     }
//     case "Clouds":{
//       parent.style.backgroundImage="url('./weatherAppSRD/clouds.jpg')"
//       break;
//     }
//     case "Rain":
//       case "Drizzle":{
//       parent.style.backgroundImage="url('./weatherAppSRD/rain.jpg')";
//       break;
//     }
//     case "Snow":{
//      parent.style.backgroundImage="url('./weatherAppSRD/snow.jpg')";
//      break;
//     }
//     case "Mist":
//     case "Haze":
//     case "Fog":{
//       parent.style.backgroundImage =
//         "url('./weatherAppSRD/mist.jpg.jpg')";
//       break;
//     }
//     default :{
//       parent.style.backgroundImage="url('./weatherAppSRD/mained-bg.jpg.jpg')";
//     }
//   }
// }

function showWeather(data){

  //  let bgImageCondition = data.weather[0].main;
  //  bgImage(bgImageCondition);

  document.getElementById("city").innerText =`${data.name}`;

  document.getElementById("temp").innerText = ` 0 - ${data.main.temp} °C`;

  document.getElementById("desc").innerText =` ${data.weather[0].description}`;

  document.getElementById("temp-min").innerText =` 0 - ${data.main.temp_min} °C`;

  document.getElementById("temp-max").innerText = ` 0 - ${data.main.temp_max} °C`;

  document.getElementById("wind-speed").innerText =` 0m/s - ${data.wind.speed} m/s`;

    function formatTime(unix){
  return new Date(unix * 1000)
    .toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit'
     });
}

  document.getElementById("sun-rise").innerText =
    ` ${formatTime(data.sys.sunrise)}`;

  document.getElementById("sun-set").innerText =
    ` ${formatTime(data.sys.sunset)}`;
}


// targetting ELEMENTS
let img = document.getElementById("slider-image");
let prevBtn = document.getElementById("prev-btn");
let nextBtn = document.getElementById("after-btn");

let currentImg = 0;

nextBtn.addEventListener('click',()=>{
  currentImg++;
  if(currentImg > images.length){
    currentImg = 0;
  }
  img.style.opacity='0';
  setTimeout(()=>{
     img.src = images[currentImg];
     img.style.opacity='1';
  },100);

});

prevBtn.addEventListener('click',()=>{
  currentImg--;
  if(currentImg < 0){
    currentImg = images.length;  
  }
  img.style.opacity='0';
  setTimeout(()=>{
    img.src = images[currentImg];
    img.style.opacity='1';
  },100)
});

let formSubmit = document.getElementById("form-submits")
formSubmit.addEventListener('submit',(e)=>{
  let data = FormData(e.target);
  console.log(data.names);
  console.log(data.FeedBack);
  let alerts = document.getElementById("alert-msg");
  alerts.alert(` "Your FeedBack and Name we Received",THANK YOU 🎉 `)
})



































// we get geo location
// navigator.geolocation.getCurrentPosition(
//     (position)=>{
//        let lat = position.coords.latitude;
//        let lon = position.coords.longitude;
//        console.log(lat);
//        console.log(lon);
//        getWeather(lat,lon);
//     },
//     (error)=>{
//         console.log("ERROR MESSAGE",error.message);
//     }
// )

// getWeather API FETCH 
// async function getWeather(lat,lon){
//     try{
//         const fetchData = await fetch( `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=a57f484f6e796700ae427c2aabdcb2dc`);
//         if(!fetchData.ok){
//             throw new Error(`HTTP ERROR :${fetchData.status}`);
//         }
//         const data = await fetchData.json();
//         console.log(data);
//          showWeather(data);
//     }
//     catch(error){
//         console.log(error.message);
//     }
// }

// show weather in UI
// function showWeather(data){
//     document.getElementById("city").innerHTML = `CITY NAME : ${data.name}`
//     document.getElementById("temp").innerHTML = `TEMPERATURE : ${data.main.temp}`
//     document.getElementById("desc").innerHTML = `CONDITION : ${data.weather[0].description}`
// }

// a57f484f6e796700ae427c2aabdcb2dc
//   `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=a57f484f6e796700ae427c2aabdcb2dc`
/**    <h1 id="city"></h1>
    <h1 id="temp"></h1>
    <h1 id="desc"></h1> */


// adding ADD EVENT LISTNER
// let cityInput = document.getElementById("cityInput");
// cityInput.addEventListener("keypress", function(e){
//     if(e.key === "Enter"){
//         searchWeather();
//     }
// })

// searchWeather() starts here
// async function searchWeather(){
//       try{
//         const city = cityInput.value;
//       if(!city){
//         alert("NO CITY NAME MENTION");
//         return;
//       }
//       const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=a57f484f6e796700ae427c2aabdcb2dc`);
//       if(!res.ok){
//         throw new Error(`HTTP ERROR ${res.status}`);
//       }
//       const data = await res.json();
//       showWeather(data);
//    }
//    catch(error){
//        console.log(error.message);
//    }
// }



// SHOWWEATHER FUNCTION TO CONNECT HTML (UI STATE)
// function showWeather(data){
//    document.getElementById("city").innerHTML = `CITY NAME :${data.name}`
//    document.getElementById("temp").innerHTML = `TEMPERATURE :${data.main.temp}`
//    document.getElementById("desc").innerHTML = `WEATHER :${data.weather[0].description}`
// }