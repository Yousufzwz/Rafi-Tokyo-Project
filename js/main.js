/**
 * Rafi from Tokyo - Main Site Interaction Script
 * Controls: Navigation, Mobile Menu, Live Search, Video Modal, Toast notifications
 */

// Searchable Site Index Data
const SEARCH_INDEX = [
  { title: 'Best Time to Visit Tokyo', category: 'Tips', url: 'tips.html#best-time', desc: 'Cherry blossoms in Spring, Fall foliage in Nov-Dec, clear Mt. Fuji winter skies.' },
  { title: 'Suica & Pasmo IC Card Guide', category: 'Tips', url: 'tips.html#transportation', desc: 'How to buy digital Suica on iPhone / Apple Wallet, Welcome Suica, and metro passes.' },
  { title: 'Tokyo Subway 24/48/72 Hour Pass', category: 'Tips', url: 'tips.html#transportation', desc: 'Unlimited rides across all Tokyo Metro and Toei subway lines for ¥800 - ¥1500.' },
  { title: 'Narita Airport to Tokyo Guide', category: 'About', url: 'about.html#airports', desc: 'Keisei Skyliner (36 min to Ueno) vs Narita Express (N\'EX direct to Shinjuku/Shibuya).' },
  { title: 'Haneda Airport Monorail & Keikyu', category: 'About', url: 'about.html#airports', desc: 'Fastest 13-minute transfer to central Tokyo via Tokyo Monorail or Keikyu Line.' },
  { title: 'Shibuya Crossing & Hachiko Spot Guide', category: 'Maps', url: 'maps.html#shibuya', desc: 'World\'s busiest intersection, best rooftop views at Shibuya Sky & hidden backstreet ramen.' },
  { title: 'Shinjuku Golden Gai & Omoide Yokocho', category: 'Maps', url: 'maps.html#shinjuku', desc: 'Atmospheric nightlife alleys, tiny 6-seat izakayas, and neon street photography.' },
  { title: 'Akihabara Electric Town & Retro Tech', category: 'Maps', url: 'maps.html#akihabara', desc: 'Anime shops, multi-floor arcades, retro gaming meccas (Super Potato) & maid cafes.' },
  { title: 'Asakusa Senso-ji Temple & Street Food', category: 'Maps', url: 'maps.html#asakusa', desc: 'Tokyo\'s oldest temple, Nakamise shopping street, melonpan, and matcha dango.' },
  { title: 'Harajuku Takeshita Street & Vintage Cafes', category: 'Maps', url: 'maps.html#harajuku', desc: 'Youth fashion capital, Omotesando luxury tree-lined boulevard, and hidden coffee spots.' },
  { title: 'Signature Rafi Tokyo Hoodie', category: 'Merch', url: 'merch.html', desc: 'Heavyweight 400 GSM fleece hoodie with Tokyo Japanese kanji embroidery.' },
  { title: 'Tokyo Eats Ramen T-Shirt', category: 'Merch', url: 'merch.html', desc: '100% Japanese cotton graphic tee featuring steaming tonkotsu ramen bowl.' },
  { title: 'Tokyo Collector Sticker Pack', category: 'Merch', url: 'merch.html', desc: 'Weatherproof vinyl stickers including Maneki Neko, Tokyo Tower, and Shinkansen.' }
];

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initSearchModal();
  initVideoModal();
  initAirportCalculator();
});

// Mobile Navigation Toggle
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggleBtn.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  const links = drawer.querySelectorAll('.nav-link');
  links.forEach(l => {
    l.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// Global Live Search Modal
function initSearchModal() {
  const searchTriggers = document.querySelectorAll('.header-search-btn');
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('searchInput');
  const resultsList = document.getElementById('searchResults');
  const closeBtn = document.getElementById('searchCloseBtn');

  if (!modal || !input || !resultsList) return;

  function openSearch() {
    modal.classList.add('active');
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 100);
    document.body.style.overflow = 'hidden';
  }

  function closeSearch() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  searchTriggers.forEach(b => b.addEventListener('click', openSearch));
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeSearch();
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  input.addEventListener('input', (e) => {
    renderSearchResults(e.target.value.trim().toLowerCase());
  });

  function renderSearchResults(query) {
    let filtered = SEARCH_INDEX;
    if (query) {
      filtered = SEARCH_INDEX.filter(item => 
        item.title.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    }

    if (filtered.length === 0) {
      resultsList.innerHTML = `
        <div style="padding: 24px; text-align: center; color: #6b7280;">
          No matching Tokyo guides found for "<strong>${escapeHtml(query)}</strong>". Try searching "Ramen", "Shibuya", or "Airport".
        </div>
      `;
      return;
    }

    resultsList.innerHTML = filtered.map(item => `
      <a href="${item.url}" class="search-result-item" onclick="document.getElementById('searchModal').classList.remove('active'); document.body.style.overflow = '';">
        <span class="result-badge">${item.category}</span>
        <div>
          <div style="font-weight: 700; color: #111827; font-size: 14px;">${item.title}</div>
          <div style="font-size: 12px; color: #6b7280; margin-top: 2px;">${item.desc}</div>
        </div>
      </a>
    `).join('');
  }
}

// Video Player Modal
function initVideoModal() {
  const modal = document.getElementById('videoModal');
  const iframe = document.getElementById('videoIframe');
  const closeBtn = document.getElementById('videoModalClose');
  if (!modal || !iframe) return;

  window.openVideoModal = function(videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1') {
    iframe.src = videoUrl;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function closeVideo() {
    iframe.src = '';
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeVideo);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeVideo();
  });
}

// Airport Transit Calculator for About Page
function initAirportCalculator() {
  const calcBtn = document.getElementById('calcTransitBtn');
  if (!calcBtn) return;

  const airportSelect = document.getElementById('calcAirport');
  const destinationSelect = document.getElementById('calcDestination');
  const resultBox = document.getElementById('calcTransitResult');

  const TRANSIT_ROUTES = {
    'narita-shinjuku': {
      line: 'JR Narita Express (N\'EX)',
      duration: '76 mins (Direct)',
      cost: '¥3,250 ($22.00 USD)',
      tip: 'Get the N\'EX Tokyo Round Trip Ticket for ¥5,000 to save over 33% if flying out of Narita within 14 days.'
    },
    'narita-shibuya': {
      line: 'JR Narita Express (N\'EX)',
      duration: '79 mins (Direct)',
      cost: '¥3,250 ($22.00 USD)',
      tip: 'The train pulls right into Shibuya Station basement. Follow signs for the Hachiko exit!'
    },
    'narita-ueno': {
      line: 'Keisei Skyliner',
      duration: '36 mins (Fastest!)',
      cost: '¥2,570 ($17.50 USD)',
      tip: 'Reaches speeds of 160 km/h! Best route if your hotel is in northern/eastern Tokyo or near Yamanote line.'
    },
    'narita-tokyo': {
      line: 'JR Narita Express or Airport Bus TYO-NRT',
      duration: '55 mins (N\'EX) or 65 mins (Bus)',
      cost: '¥1,300 (Bus) / ¥3,070 (N\'EX)',
      tip: 'The TYO-NRT low-cost airport bus departs every 10 minutes right outside Terminal 1, 2, and 3.'
    },
    'haneda-shinjuku': {
      line: 'Keikyu Line to Shinagawa -> JR Yamanote Line',
      duration: '32 mins',
      cost: '¥500 ($3.40 USD)',
      tip: 'Very frequent departures. Tap your digital Suica or Pasmo on your phone for instant entry.'
    },
    'haneda-shibuya': {
      line: 'Keikyu Line to Shinagawa -> JR Yamanote Line',
      duration: '28 mins',
      cost: '¥470 ($3.20 USD)',
      tip: 'Switching at Shinagawa is completely hassle-free with cross-platform transfer.'
    },
    'haneda-ueno': {
      line: 'Tokyo Monorail to Hamamatsucho -> JR Yamanote Line',
      duration: '30 mins',
      cost: '¥670 ($4.50 USD)',
      tip: 'The monorail offers panoramic views of Tokyo Bay and rainbow bridge as you glide into town!'
    },
    'haneda-tokyo': {
      line: 'Tokyo Monorail Haneda Express -> JR Yamanote Line',
      duration: '22 mins',
      cost: '¥670 ($4.50 USD)',
      tip: 'Super fast! Non-stop from Haneda Terminal 3 to Hamamatsucho Station in only 13 minutes.'
    }
  };

  calcBtn.addEventListener('click', () => {
    const airport = airportSelect.value;
    const dest = destinationSelect.value;
    const key = `${airport}-${dest}`;
    const info = TRANSIT_ROUTES[key] || {
      line: 'Tokyo Subway & JR Rapid Network',
      duration: '35 - 50 mins',
      cost: '¥600 - ¥2,800',
      tip: 'Use Google Maps or Navitime Japan app for up-to-the-minute platform numbers.'
    };

    resultBox.innerHTML = `
      <div style="background: rgba(255, 0, 122, 0.1); border: 1.5px solid #ff007a; border-radius: 8px; padding: 18px; margin-top: 16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 8px;">
          <h4 style="color:#ffffff; font-size:16px; font-weight:800;">Recommended Route: ${info.line}</h4>
          <span style="background:#ff007a; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:4px;">FASTEST</span>
        </div>
        <div style="display:flex; gap: 20px; font-size:13px; color:#e2e8f0; margin-bottom: 10px;">
          <span>⏱️ <strong>Travel Time:</strong> ${info.duration}</span>
          <span>💴 <strong>Est. Fare:</strong> ${info.cost}</span>
        </div>
        <p style="font-size:12px; color:#cbd5e1; line-height: 1.5; margin:0;">
          💡 <strong>Rafi's Pro-Tip:</strong> ${info.tip}
        </p>
      </div>
    `;
  });
}

// Global Toast Notification
window.showToast = function(message) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
};

// Utility
function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
