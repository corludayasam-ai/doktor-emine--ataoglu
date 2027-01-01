document.addEventListener("DOMContentLoaded", function () {

    // Mobil Menü Fonksiyonu
    const hamburger = document.getElementById('hamburger-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!hamburger) return; // menüsü olmayan sayfa (kvkk.html)
    hamburger.addEventListener('click', function () {
        mobileMenu.classList.toggle('show');
    });

    // Mobil menüdeki linklere tıklayınca menüyü kapat
    const mobileLinks = document.querySelectorAll('.mobile-menu a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('show');
        });
    });


    // Not: Masaüstü menüdeki linkler için scroll-behavior: smooth CSS'de ayarlandı.
    // ===== YENİ EKLENEN SLIDER KODU =====
    const slides = document.querySelectorAll('.slide');
    const nextButton = document.getElementById('next-slide');
    const prevButton = document.getElementById('prev-slide');
    let currentSlide = 0;

    function showSlide(index) {
        // Tüm slide'lardan 'active' class'ını kaldır
        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // Gelen index'teki slide'a 'active' class'ını ekle
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide++;
        if (currentSlide >= slides.length) {
            currentSlide = 0; // Başa dön
        }
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide--;
        if (currentSlide < 0) {
            currentSlide = slides.length - 1; // Sona git
        }
        showSlide(currentSlide);
    }

    // Butonlara tıklama olaylarını ekle
    if (nextButton && prevButton) {
        nextButton.addEventListener('click', nextSlide);
        prevButton.addEventListener('click', prevSlide);
    }

    // İlk slide'ı göster (sayfa yüklendiğinde)
    if (slides.length > 0) {
        showSlide(currentSlide);
    }
    // ===== SLIDER KODU SONU =====

    // ===== KLİNİK SLIDER KODU =====
    const clinicSlides = document.querySelectorAll('.clinic-slide');
    const clinicNextBtn = document.getElementById('clinic-next-slide');
    const clinicPrevBtn = document.getElementById('clinic-prev-slide');
    let currentClinicSlide = 0;

    function showClinicSlide(index) {
        clinicSlides.forEach(slide => slide.classList.remove('active'));
        if (clinicSlides[index]) {
            clinicSlides[index].classList.add('active');
        }
    }

    if (clinicNextBtn && clinicPrevBtn && clinicSlides.length > 0) {
        clinicNextBtn.addEventListener('click', () => {
            currentClinicSlide++;
            if (currentClinicSlide >= clinicSlides.length) currentClinicSlide = 0;
            showClinicSlide(currentClinicSlide);
        });

        clinicPrevBtn.addEventListener('click', () => {
            currentClinicSlide--;
            if (currentClinicSlide < 0) currentClinicSlide = clinicSlides.length - 1;
            showClinicSlide(currentClinicSlide);
        });

        showClinicSlide(currentClinicSlide);

        // Otomatik geçiş
        setInterval(() => {
            currentClinicSlide++;
            if (currentClinicSlide >= clinicSlides.length) currentClinicSlide = 0;
            showClinicSlide(currentClinicSlide);
        }, 5000);
    }
    // ===== KLİNİK SLIDER KODU SONU =====
});

// ===== ÇEREZ ONAYI + GOOGLE ANALYTICS =====
// Kural: "Kabul Et" denmeden Google Analytics yüklenmez. Tercih alttaki "Çerez tercihi" linkinden değiştirilebilir.
(function () {
    const GA_ID = 'G-FJ22DLLK6B';
    const KEY = 'cerez_onay_v2';
    let loaded = false;

    function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) { } }

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }

    function loadAnalytics() {
        if (loaded) return;
        loaded = true;
        gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        gtag('js', new Date());
        gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
    }

    function clearAnalytics() {
        window['ga-disable-' + GA_ID] = true;
        document.cookie.split(';').forEach(function (c) {
            const name = c.split('=')[0].trim();
            if (name.indexOf('_ga') === 0) {
                ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(function (d) {
                    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
                });
            }
        });
    }

    document.addEventListener('click', function (e) {
        if (!loaded || !e.target.closest) return;
        const a = e.target.closest('a[href]');
        if (!a) return;
        const h = a.getAttribute('href');
        const name = h.indexOf('tel:') === 0 ? 'telefon_tiklama'
            : h.indexOf('mailto:') === 0 ? 'eposta_tiklama'
                : /wa\.me|whatsapp\.com/.test(h) ? 'whatsapp_tiklama'
                    : /instagram\.com/.test(h) ? 'instagram_tiklama' : null;
        if (name) gtag('event', name);
    });

    function showBanner() {
        if (document.getElementById('cerez-bandi')) return;
        const b = document.createElement('div');
        b.id = 'cerez-bandi';
        b.setAttribute('role', 'dialog');
        b.setAttribute('aria-label', 'Çerez tercihi');
        b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:9999;background:#fff;color:#2c3e50;border-radius:10px;box-shadow:0 6px 30px rgba(0,0,0,.25);padding:18px 20px;font-family:Lato,sans-serif;font-size:16px;line-height:1.5';
        b.innerHTML = '<p style="margin:0 0 14px">Ziyaretleri ölçmek için Google Analytics çerezi kullanmak istiyoruz. Kabul ederseniz ziyaret verileriniz yurt dışındaki Google sunucularına aktarılır. <a href="/kvkk.html" style="color:#3b0747;font-weight:700">Aydınlatma metni</a></p><div style="display:flex;gap:10px"></div>';
        [['Reddet', 'red'], ['Kabul Et', 'kabul']].forEach(function (x) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = x[0];
            btn.style.cssText = 'flex:1;min-height:44px;border:1px solid #2c3e50;border-radius:8px;background:#2c3e50;color:#fff;font:inherit;font-weight:700;cursor:pointer';
            btn.addEventListener('click', function () {
                setChoice(x[1]);
                b.remove();
                if (x[1] === 'kabul') loadAnalytics();
                else if (loaded) { clearAnalytics(); location.reload(); }
            });
            b.lastChild.appendChild(btn);
        });
        document.body.appendChild(b);
    }

    document.addEventListener('DOMContentLoaded', function () {
        const links = document.querySelector('.footer-links');
        if (links) {
            const a = document.createElement('a');
            a.href = '#';
            a.textContent = 'Çerez tercihi';
            a.style.cssText = 'color:#fff;text-decoration:none';
            a.addEventListener('click', function (e) { e.preventDefault(); showBanner(); });
            links.appendChild(a);
        }
        const c = getChoice();
        if (c === 'kabul') loadAnalytics();
        else if (c !== 'red') showBanner();
    });
})();
// ===== ÇEREZ ONAYI SONU =====
