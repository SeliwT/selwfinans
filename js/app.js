/**
 * PROJE: Global Finans Danışmanlığı PWA
 * API: Exchangerate-API V6
 */

// --- AYARLAR ---
const API_KEY = "48738dde0bd78adf48aad2e5"; 
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;
const BACKUP_URL = "data/sample.json"; 

// PWA Yükleme Logu
window.addEventListener('beforeinstallprompt', (e) => {
  console.log('PWA yüklemeye hazır!');
});

// Service Worker Kaydı
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js')
        .then(() => console.log('Service Worker: Aktif'))
        .catch(err => console.error('Service Worker Hatası:', err));
}

// --- VERİ ÇEKME MERKEZİ ---
async function fetchData() {
    const loader = document.getElementById('loader');
    const alertBox = document.getElementById('api-alert');
    if(loader) loader.style.display = 'block';

    try {
        const response = await fetch(BASE_URL);
        if (!response.ok) throw new Error("API Hatası");
        const data = await response.json();

        // V6 uyumluluğu
        if (data.conversion_rates) {
            data.rates = data.conversion_rates;
        }

        if(loader) loader.style.display = 'none';
        return data;
    } catch (error) {
        console.warn("Yedek veriye geçiliyor:", error);
        if (alertBox) {
            alertBox.innerHTML = "⚠️ Canlı bağlantı yok. Yedek veri kullanılıyor.";
            alertBox.style.display = 'block';
        }
        try {
            const backup = await fetch(BACKUP_URL);
            return await backup.json();
        } catch (e) { console.error("Yedek veri yok"); }
    }
}

// --- SAYFA 1: ANA SAYFA (index.html) ---
async function loadHome() {
    const data = await fetchData();
    const container = document.getElementById('featured-rates');
    
    if(!container || !data) return;
    
    // 1. Vitrin (Featured) Kısmı
    const vitrin = ['TRY', 'EUR', 'GBP', 'JPY'];
    container.innerHTML = '';
    vitrin.forEach(code => {
        const rate = data.rates[code];
        if(rate) {
            container.innerHTML += `
                <div class="col-6 col-md-3 mb-3">
                    <div class="card text-center shadow-sm h-100 border-primary">
                        <div class="card-body">
                            <h5 class="card-title text-primary">${code}</h5>
                            <p class="fs-4 fw-bold">${rate.toFixed(2)}</p>
                            <a href="detail.html?code=${code}" class="btn btn-sm btn-outline-dark">Analiz</a>
                        </div>
                    </div>
                </div>`;
        }
    });

    // 2. GELİŞMİŞ ÇAPRAZ KUR HESAPLAMA (YENİ)
    const amountInput = document.getElementById('calc-amount');
    const fromSelect = document.getElementById('calc-from');
    const toSelect = document.getElementById('calc-to');
    const resultDisplay = document.getElementById('calc-result');

    if (amountInput && fromSelect && toSelect) {
        // Dropdownları doldur
        const codes = Object.keys(data.rates).sort();
        
        // Önce temizle ama varsayılanları kaybetmemek için dikkatli ekle
        fromSelect.innerHTML = "";
        toSelect.innerHTML = "";

        codes.forEach(code => {
            // From seçeneği
            const optionFrom = document.createElement('option');
            optionFrom.value = code;
            optionFrom.text = code;
            if(code === "EUR") optionFrom.selected = true; // Varsayılan EUR
            fromSelect.appendChild(optionFrom);

            // To seçeneği
            const optionTo = document.createElement('option');
            optionTo.value = code;
            optionTo.text = code;
            if(code === "TRY") optionTo.selected = true; // Varsayılan TRY
            toSelect.appendChild(optionTo);
        });

        // HESAPLAMA MANTIĞI
        function calculateCrossRate() {
            const amount = parseFloat(amountInput.value);
            const fromCode = fromSelect.value;
            const toCode = toSelect.value;

            // API USD tabanlı olduğu için:
            // 1. Önce "From" parasını USD'ye çevir: (Miktar / From_Rate)
            // 2. Sonra o USD'yi "To" parasına çevir: (USD * To_Rate)
            const fromRate = data.rates[fromCode]; // USD değeri
            const toRate = data.rates[toCode];     // USD değeri

            if (fromRate && toRate && !isNaN(amount)) {
                // Çapraz Hesaplama Formülü
                const result = (amount / fromRate) * toRate;
                
                resultDisplay.innerHTML = `
                    ${amount} ${fromCode} = ${result.toLocaleString('tr-TR', {maximumFractionDigits: 2})} ${toCode}
                `;
            } else {
                resultDisplay.innerText = "Hata";
            }
        }

        // Kullanıcı bir şeye dokununca hesapla
        amountInput.addEventListener('input', calculateCrossRate);
        fromSelect.addEventListener('change', calculateCrossRate);
        toSelect.addEventListener('change', calculateCrossRate);

        // Başlangıçta hesapla
        calculateCrossRate();
    }
}

// --- SAYFA 2: LİSTE (products.html) ---
async function loadProducts() {
    const data = await fetchData();
    const listContainer = document.getElementById('rates-list');
    const searchInput = document.getElementById('search-input');
    if(!listContainer || !data) return;
    
    const rates = data.rates;
    function renderList(query = "") {
        listContainer.innerHTML = "";
        Object.keys(rates).forEach(code => {
            if (code.toLowerCase().includes(query.toLowerCase())) {
                listContainer.innerHTML += `
                    <div class="col-md-4 col-sm-6 mb-3">
                        <div class="card h-100 shadow-sm border-0">
                            <div class="card-body d-flex justify-content-between align-items-center">
                                <div><strong class="fs-5">${code}</strong><div class="text-muted small">1 USD = ${rates[code].toFixed(4)}</div></div>
                                <a href="detail.html?code=${code}" class="btn btn-primary btn-sm">Detay ></a>
                            </div>
                        </div>
                    </div>`;
            }
        });
    }
    renderList();
    searchInput.addEventListener('input', (e) => renderList(e.target.value));
}

// --- SAYFA 3: DETAY (detail.html) ---
async function loadDetail() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const container = document.getElementById('detail-content');
    if(!container) return;
    if (!code) { window.location.href = 'products.html'; return; }

    const data = await fetchData();
    const rate = data.rates[code];

    if (!rate) { container.innerHTML = "Veri yok"; return; }

    container.innerHTML = `
        <div class="card shadow-lg border-0">
            <div class="card-header bg-dark text-white text-center py-4"><h2 class="m-0">USD / ${code}</h2></div>
            <div class="card-body text-center p-5">
                <h1 class="display-2 fw-bold text-success">${rate.toFixed(4)} <span class="fs-4 text-dark">${code}</span></h1>
                <hr>
                <h5>Hızlı Çeviri (USD -> ${code})</h5>
                <ul class="list-group list-group-flush">
                    <li class="list-group-item">10 USD = ${(rate * 10).toFixed(2)}</li>
                    <li class="list-group-item">100 USD = ${(rate * 100).toFixed(2)}</li>
                    <li class="list-group-item">1000 USD = ${(rate * 1000).toFixed(2)}</li>
                </ul>
            </div>
        </div>`;
}

// --- SAYFA 4: İLETİŞİM (contact.html) ---
function initContact() {
    const form = document.getElementById('contact-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('form-feedback').style.display = 'block';
            form.reset();
        });
    }
}

// --- MENÜ AKTİF YAPMA ---
function setActiveNavLink() {
    const page = window.location.pathname.split("/").pop();
    const map = { 'index.html': 'nav-home', '': 'nav-home', 'products.html': 'nav-products', 'about.html': 'nav-about', 'contact.html': 'nav-contact' };
    const id = map[page];
    if(id) {
        const el = document.getElementById(id);
        if(el) el.classList.add("active");
    }
}
document.addEventListener("DOMContentLoaded", setActiveNavLink);