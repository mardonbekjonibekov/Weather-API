const fetchWeatherBtn = document.getElementById('fetchWeather');

fetchWeatherBtn.addEventListener('click', async function() {
    const region = document.getElementById('regionSelect').value;
    const resultDiv = document.getElementById('weatherResult');

    // Agar hech narsa tanlanmagan bo'lsa
    if (!region) {
        alert("Iltimos, viloyatni tanlang!");
        return;
    }

    const apiKey = 'ec50f0157fd7b526a25bf3e7530887d3'; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${region}&appid=${apiKey}&units=metric&lang=uz`;

    resultDiv.innerHTML = "<p>Yuklanmoqda...</p>";

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        resultDiv.innerHTML = `
            <h3 style="color: #00f2fe; margin-bottom: 10px;">${data.name}</h3>
            <h1 style="font-size: 45px; margin: 10px 0;">${Math.round(data.main.temp)}°C</h1>
            <p style="text-transform: capitalize; font-size: 18px;">${data.weather[0].description}</p>
            <hr style="margin: 15px 0; border: 0.5px solid rgba(255,255,255,0.2);">
            <div style="display: flex; justify-content: space-around; font-size: 14px;">
                <span>Namlik: ${data.main.humidity}%</span>
                <span>Shamol: ${data.wind.speed} m/s</span>
            </div>
        `;
    } catch (error) {
        console.error("Xatolik yuz berdi:", error.message);
        resultDiv.innerHTML = "<p style='color: #ff6b6b;'>Ma'lumotni yuklashda xatolik! API kalit aktivligini tekshiring.</p>";
    }
});