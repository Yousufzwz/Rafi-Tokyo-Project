/**
 * Rafi from Tokyo - Maps Page Interactive System
 * Integrates Leaflet.js with Tokyo Neighborhood Guides
 */

const TOKYO_LOCATIONS = [
  {
    id: 'shibuya',
    name: 'Shibuya Crossing & Dogenzaka',
    jpName: '渋谷',
    category: 'food',
    coords: [35.6595, 139.7004],
    zoom: 15,
    spots: [
      { num: 1, name: 'Shibuya Scramble Crossing', desc: 'World’s busiest crossing with over 3,000 pedestrians per light cycle' },
      { num: 2, name: 'Shibuya Sky 360° Rooftop Observatory', desc: 'Breathtaking open-air panoramic view of Mount Fuji and Tokyo cityscape' },
      { num: 3, name: 'Ichiran Shibuya (Secret Alley Branch)', desc: 'Iconic tonkotsu ramen booths with customizable noodle firmness & rich broth' },
      { num: 4, name: 'Nonbei Yokocho (Drunkard’s Alley)', desc: 'Post-war nostalgic alleyway with retro Showa-era tiny 5-seat izakayas' }
    ]
  },
  {
    id: 'shinjuku',
    name: 'Shinjuku Golden Gai & Omoide Yokocho',
    jpName: '新宿',
    category: 'nightlife',
    coords: [35.6938, 139.7034],
    zoom: 15,
    spots: [
      { num: 1, name: 'Golden Gai Nightlife Alleys', desc: 'Over 200 miniature bars packed into 6 narrow pedestrian alleys' },
      { num: 2, name: 'Omoide Yokocho (Memory Lane)', desc: 'Yakitori charcoal skewers and cold draft Asahi beer under paper red lanterns' },
      { num: 3, name: 'Tokyo Metropolitan Government Building', desc: 'Free 45th floor observation deck overlooking all of Kanto region' },
      { num: 4, name: 'Kabukicho Godzilla Road & Tower', desc: 'Life-sized Godzilla head roaring over Shinjuku entertainment district' }
    ]
  },
  {
    id: 'asakusa',
    name: 'Asakusa Historic District & Senso-ji',
    jpName: '浅草',
    category: 'culture',
    coords: [35.7148, 139.7967],
    zoom: 15,
    spots: [
      { num: 1, name: 'Senso-ji Temple & Kaminarimon', desc: 'Tokyo’s oldest Buddhist temple founded in 645 AD with giant red lantern' },
      { num: 2, name: 'Nakamise-Dori Shopping Arcade', desc: 'Traditional artisan stalls selling freshly baked ningyo-yaki & rice crackers' },
      { num: 3, name: 'Suzukien Asakusa (Level 7 Matcha)', desc: 'The world’s richest and most intense matcha gelato' },
      { num: 4, name: 'Sumida River Boardwalk & Skytree View', desc: 'Picturesque riverside promenade gazing directly at Tokyo Skytree' }
    ]
  },
  {
    id: 'akihabara',
    name: 'Akihabara Electric Town & Retro Tech',
    jpName: '秋葉原',
    category: 'shopping',
    coords: [35.6983, 139.7731],
    zoom: 15,
    spots: [
      { num: 1, name: 'Super Potato Retro Game Palace', desc: 'Legendary multi-floor sanctuary for vintage Famicom, Game Boy & arcade cabinets' },
      { num: 2, name: 'Radio Kaikan Mega Hobby Building', desc: '10 stories of rare anime collectibles, figurines, and model kits' },
      { num: 3, name: 'Kanda Myojin IT Tech Shrine', desc: 'Historic Edo shrine that offers electronic talisman amulets for tech safety' },
      { num: 4, name: 'Gachapon Hall Akihabara', desc: 'Over 500 capsule toy vending machines lined wall-to-wall' }
    ]
  },
  {
    id: 'harajuku',
    name: 'Harajuku & Cat Street Fashion',
    jpName: '原宿',
    category: 'shopping',
    coords: [35.6702, 139.7027],
    zoom: 15,
    spots: [
      { num: 1, name: 'Takeshita Street Kawaii Alley', desc: 'The epicentre of Japanese pop culture, sweet crepes, and vibrant streetwear' },
      { num: 2, name: 'Cat Street Hidden Boutique Route', desc: 'Chic pedestrian strip connecting Harajuku and Shibuya with indie Japanese brands' },
      { num: 3, name: 'Meiji Jingu Sacred Forest Shrine', desc: 'Majestic Shinto shrine hidden inside a 170-acre evergreen forest' },
      { num: 4, name: 'Chop Coffee & Omotesando Alleys', desc: 'Micro-roasters and architectural masterpieces hidden off main avenue' }
    ]
  },
  {
    id: 'tsukiji',
    name: 'Tsukiji Outer Market & Seafood Haven',
    jpName: '築地',
    category: 'food',
    coords: [35.6655, 139.7708],
    zoom: 15,
    spots: [
      { num: 1, name: 'Tsukiji Outer Fish Market', desc: 'Vibrant morning street market with fresh oysters, wagyu skewers & king crab' },
      { num: 2, name: 'Yamacho Tamagoyaki Stall', desc: 'Piping-hot Japanese sweet rolled omelette freshly cooked on skewer for ¥150' },
      { num: 3, name: 'Sushi Daiwa & Kaisendon Bowls', desc: 'Daily sashimi rice bowls topped with sea urchin uni, salmon roe, and fatty tuna' },
      { num: 4, name: 'Namiyoke Inari Shrine', desc: 'The historic sea-protection guardian shrine with giant wooden lion masks' }
    ]
  }
];

let tokyoMap = null;
let markersMap = {};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('leafletMap')) {
    initLeafletMap();
    initMapFilters();
  }
});

function initLeafletMap() {
  // Center on Tokyo
  tokyoMap = L.map('leafletMap', {
    center: [35.6812, 139.7671],
    zoom: 12,
    scrollWheelZoom: false
  });

  // Modern clean tile layer (OpenStreetMap / CartoDB Voyager)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    maxZoom: 19
  }).addTo(tokyoMap);

  // Custom Pink Pin Icons
  const customIcon = L.divIcon({
    className: 'custom-map-marker',
    html: `
      <div style="
        background: #ff007a;
        color: white;
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 10px rgba(255, 0, 122, 0.5);
        border: 2px solid #ffffff;
      ">
        <span style="transform: rotate(45deg); font-weight: 900; font-size: 14px;">📍</span>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });

  TOKYO_LOCATIONS.forEach(loc => {
    const popupContent = `
      <div style="font-family:'Outfit',sans-serif; min-width: 200px;">
        <h3 style="color:#ff007a; font-size:16px; font-weight:800; margin-bottom:4px;">${loc.name}</h3>
        <p style="font-size:12px; color:#4b5563; margin-bottom:8px;">${loc.spots.length} Top Rafi Verified Spots</p>
        <button onclick="scrollToGuide('${loc.id}')" style="background:#111827; color:#fff; border:none; padding:4px 12px; border-radius:4px; font-size:11px; font-weight:700; cursor:pointer;">
          View Neighborhood Spots ↓
        </button>
      </div>
    `;

    const marker = L.marker(loc.coords, { icon: customIcon }).addTo(tokyoMap);
    marker.bindPopup(popupContent);
    markersMap[loc.id] = marker;
  });
}

function initMapFilters() {
  const filterBtns = document.querySelectorAll('.map-tag-btn');
  const cards = document.querySelectorAll('.map-guide-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-category');
      cards.forEach(card => {
        if (cat === 'all' || card.getAttribute('data-category') === cat) {
          card.style.display = 'grid';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

window.focusLocation = function(locId) {
  const loc = TOKYO_LOCATIONS.find(l => l.id === locId);
  if (loc && tokyoMap) {
    tokyoMap.flyTo(loc.coords, loc.zoom, { duration: 1.2 });
    if (markersMap[locId]) {
      setTimeout(() => markersMap[locId].openPopup(), 1200);
    }
    const mapEl = document.getElementById('leafletMap');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
};

window.scrollToGuide = function(locId) {
  const el = document.getElementById(`guide-${locId}`);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
};
