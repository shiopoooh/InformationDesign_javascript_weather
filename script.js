// JavaScript

const btn = document.getElementById('get-weather-btn');
const resultContainer = document.getElementById('weather-result'); // 表示先の要素

// 四国4県の座標データ
const shikokuLocations = [
    { name: '香川（高松）', lat: 34.3428, lon: 134.0466 },
    { name: '徳島（徳島）', lat: 34.0658, lon: 134.5593 },
    { name: '愛媛（松山）', lat: 33.8416, lon: 132.7657 },
    { name: '高知（高知）', lat: 33.5597, lon: 133.5311 },
];

const weatherCodes = {
    0: { text: '快晴', icon: '☀️' },
    1: { text: '晴れ', icon: '🌤️' },
    2: { text: '一部曇り', icon: '⛅' },
    3: { text: '曇り', icon: '☁️' },
    45: { text: '霧', icon: '🌫️' },
    48: { text: '霧', icon: '🌫️' },
    51: { text: '霧雨', icon: '🌦️' },
    61: { text: '小雨', icon: '🌧️' },
    63: { text: '雨', icon: '🌧️' },
    65: { text: '大雨', icon: '🌧️' },
    71: { text: '小雪', icon: '❄️' },
    73: { text: '雪', icon: '❄️' },
    75: { text: '大雪', icon: '❄️' },
    80: { text: 'にわか雨', icon: '🌦️' },
    95: { text: '雷雨', icon: '⛈️' },
};

async function fetchShikokuWeather() {
    resultContainer.innerHTML = '取得中...';

    const requests = shikokuLocations.map(async (loc) => {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current_weather=true`;
        const res = await fetch(url);
        const data = await res.json();
        return {
            name: loc.name,
            current: data.current_weather,
        };
    });

    const results = await Promise.all(requests);

    resultContainer.innerHTML = results
        .map(({ name, current }) => {
            const info = weatherCodes[current.weathercode] || { text: '不明', icon: '?' };
            return `<div><strong>${name}</strong>: ${info.icon} ${info.text} (${current.temperature}℃)</div>`;
        })
        .join('');
}

btn.addEventListener('click', fetchShikokuWeather);