/* script.js — WeatherScape (static demo)
   - Static demo data for 4 cities
   - Click a card to show cinematic landscape + detailed 5-day forecast
   - Edit city temperatures or images below in `cityData`
*/

// ---------- STATIC CITY DATA (edit these values if you want) ----------
const cityData = {
  "Bahamas": {
    display: "Nassau, Bahamas",
    currentTemp: 28,
    weatherType: "Clear skies",
    feels: 29,
    humidity: 72,
    wind: "6 km/h",
    forecast: [28, 27, 29, 28, 30],
    // Beautiful turquoise beach image
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=85",
    description: "Warm, turquoise seas and palm beaches."
  },
  "Edmonton": {
    display: "Edmonton, Canada",
    currentTemp: 10,
    weatherType: "Snowy",
    feels: 7,
    humidity: 65,
    wind: "14 km/h",
    forecast: [9, 8, 11, 7, 10],
    // Snowy forest / winter skyline
    image: "https://images.unsplash.com/photo-1517821099606-53f2d9a0b54f?auto=format&fit=crop&w=2400&q=85",
    description: "Crisp air, snowy scenes and bright blue shadows."
  },
  "Jerusalem": {
    display: "Jerusalem, Israel",
    currentTemp: 30,
    weatherType: "Sunny",
    feels: 31,
    humidity: 40,
    wind: "9 km/h",
    forecast: [31, 29, 32, 30, 28],
    // Golden city at sunset
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2400&q=85",
    description: "Golden stone, warm sunsets and historic skylines."
  },
  "New York": {
    display: "New York, USA",
    currentTemp: 18,
    weatherType: "Cloudy",
    feels: 17,
    humidity: 58,
    wind: "11 km/h",
    forecast: [19, 20, 18, 17, 21],
    // City skyline at dawn
    image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=2400&q=85",
    description: "Skyline silhouettes, bridges and urban glow."
  }
};

// ---------- DOM refs ----------
const cardsContainer = document.getElementById('cards');
const bg = document.getElementById('bg');
const bgOverlay = document.querySelector('.bg-overlay');

const detailPanel = document.getElementById('detail');
const backBtn = document.getElementById('backBtn');
const detailName = document.getElementById('detailName');
const detailType = document.getElementById('detailType');
const detailTemp = document.getElementById('detailTemp');
const detailFeels = document.getElementById('detailFeels');
const detailHumidity = document.getElementById('detailHumidity');
const detailWind = document.getElementById('detailWind');
const detailSummary = document.getElementById('detailSummary');
const detailForecast = document.getElementById('detailForecast');

const quickButtons = document.querySelectorAll('.small-btn');

// ---------- build the grid of cards ----------
function buildCards(){
  cardsContainer.classList.add('grid');
  for (const key of Object.keys(cityData)){
    const c = cityData[key];
    const card = document.createElement('article');
    card.className = 'card fade-up';
    card.setAttribute('role','listitem');
    card.tabIndex = 0;
    card.dataset.city = key;

    // poster div uses background image
    const poster = document.createElement('div');
    poster.className = 'poster';
    poster.style.backgroundImage = `url("${c.image}")`;

    const sheen = document.createElement('div');
    sheen.className = 'card-sheen';

    const content = document.createElement('div');
    content.className = 'card-content';
    content.innerHTML = `
      <div class="kicker">${key.toUpperCase()}</div>
      <h3 class="title">${c.display}</h3>
      <div class="temp">${c.currentTemp}°C</div>
      <div class="desc">${c.weatherType}</div>
    `;

    card.appendChild(poster);
    card.appendChild(sheen);
    card.appendChild(content);

    // click & keyboard handler
    card.addEventListener('click', () => openDetail(key));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(key); } });

    cardsContainer.appendChild(card);
  }
}

// ---------- open detail for a city ----------
function openDetail(cityKey){
  const data = cityData[cityKey];
  if (!data) return;

  // update background image with subtle transition
  bg.style.opacity = 0;
  setTimeout(()=> {
    bg.style.backgroundImage = `url("${data.image}")`;
    bg.style.opacity = 1;
  }, 220);

  // overlay tint based on weather
  if (data.weatherType.toLowerCase().includes('snow')) bgOverlay.style.background = 'linear-gradient(180deg, rgba(180,220,255,0.06), rgba(10,20,40,0.7))';
  else if (data.weatherType.toLowerCase().includes('rain')) bgOverlay.style.background = 'linear-gradient(180deg, rgba(120,160,200,0.06), rgba(1,4,12,0.7))';
  else if (data.weatherType.toLowerCase().includes('sun') || data.weatherType.toLowerCase().includes('clear')) bgOverlay.style.background = 'linear-gradient(180deg, rgba(255,230,160,0.06), rgba(1,4,8,0.55))';
  else bgOverlay.style.background = 'linear-gradient(180deg, rgba(120,160,200,0.04), rgba(1,4,10,0.6))';

  // populate detail fields
  detailName.textContent = data.display;
  detailType.textContent = data.weatherType;
  detailTemp.textContent = `${data.currentTemp}°C`;
  detailFeels.textContent = `Feels: ${data.feels}°`;
  detailHumidity.textContent = `Humidity: ${data.humidity}%`;
  detailWind.textContent = `Wind: ${data.wind}`;
  detailSummary.textContent = data.description;

  // build forecast tiles
  detailForecast.innerHTML = '';
  const days = ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5'];
  data.forecast.forEach((t, i) => {
    const tile = document.createElement('div');
    tile.className = 'forecast-tile';
    const main = (t >= 30) ? 'Clear' : (t >= 20 ? 'Clouds' : (t >= 5 ? 'Rain' : 'Snow'));
    tile.innerHTML = `<div class="day">${days[i]}</div>
                      <div class="icon">${iconFor(main)}</div>
                      <div class="t">${t}°C</div>`;
    detailForecast.appendChild(tile);
  });

  // show detail view
  detailPanel.hidden = false;
  detailPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // small animation
  setTimeout(()=> detailPanel.classList.add('visible'), 60);
}

// back to grid
backBtn.addEventListener('click', () => {
  detailPanel.classList.remove('visible');
  setTimeout(()=> { detailPanel.hidden = true; }, 280);
});

// helper: emoji icon from simple main type
function iconFor(main){
  switch(main){
    case 'Clear': return '☀️';
    case 'Clouds': return '☁️';
    case 'Rain': return '🌧️';
    case 'Snow': return '❄️';
    default: return '🌤️';
  }
}

// quick buttons wired to open city
quickButtons.forEach(b => {
  b.addEventListener('click', () => {
    const city = b.dataset.city;
    openDetail(city);
  });
});

// init
function init(){
  // set initial background opacity and style
  bg.style.opacity = 1;
  bg.style.transition = 'opacity .6s ease';
  buildCards();
  // reveal small intro animations
  document.querySelectorAll('.fade-up').forEach((el, i) => { el.style.animationDelay = (i*80)+'ms'; });
}

document.addEventListener('DOMContentLoaded', init);