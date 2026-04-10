async function getWeather() {
  let city = document.getElementById("city").value;

  let apiKey = "a1f1359fbe9b9dd7872e8f8dd13c5ba9";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    console.log(data);

    if (data.cod === "404") {
      document.getElementById("result").innerHTML = "City not found!";
      return;
    }

    let temp = data.main.temp;
    let weather = data.weather[0].main;

    document.getElementById("result").innerHTML =
      `Temperature: ${temp}°C <br> Condition: ${weather}`;

  } catch (error) {
    document.getElementById("result").innerHTML = "Error fetching data";
  }
}