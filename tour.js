const uiText = {
  ru: {
    backBtn: "← Назад",
    routeTitle: "НАШ ПУТЬ",
    photosTitle: "ФОТО С НАШИХ ТУРОВ",
    faqTitle: "ЧАСТЫЕ ВОПРОСЫ",
    contactsTitle: "СВЯЗАТЬСЯ С НАМИ",
    mapBtn: "Открыть на карте",
    kmSuffix: "км от старта",
    footerText: "© 2026 Туры Бэки — Все права защищены"
  },
  ka: {
    backBtn: "← უკან",
    routeTitle: "ჩვენი გზა",
    photosTitle: "ფოტოები ტურებიდან",
    faqTitle: "ხშირად დასმული კითხვები",
    contactsTitle: "დაგვიკავშირდით",
    mapBtn: "რუკაზე გახსნა",
    kmSuffix: "კმ სტარტიდან",
    footerText: "© 2026 ბექას ტურები — ყველა უფლება დაცულია"
  },
  en: {
    backBtn: "← Back",
    routeTitle: "OUR ROUTE",
    photosTitle: "TOUR PHOTOS",
    faqTitle: "FAQ",
    contactsTitle: "CONTACT US",
    mapBtn: "Open on Map",
    kmSuffix: "km from start",
    footerText: "© 2026 Beka's Tours — All rights reserved"
  }
};

const toursData = {
  1: {
    folder: "images/foto_tour_1",
    photos: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg"],
    ru: {
      title: "КАЗБЕГИ И ВОЕННО-ГРУЗИНСКАЯ ДОРОГА",
      subtitle: "Горный маршрут с панорамными остановками",
      destination: "Конечная остановка: Степанцминда (Казбеги) и храм Гергети у подножия горы Казбек.",
      stops: [
        { name: "Крепость Ананури", km: 65, desc: "Остановка у водохранилища и старинного комплекса.", map: "https://maps.google.com/?q=Ananuri" },
        { name: "Арка Дружбы народов", km: 120, desc: "Смотровая площадка над ущельем.", map: "https://maps.google.com/?q=Gudauri+Panorama" },
        { name: "Гергетская Троица", km: 155, desc: "Финальная точка маршрута с видами на вершину.", map: "https://maps.google.com/?q=Gergeti+Trinity+Church" }
      ],
      faq: [
        { q: "Сколько длится поездка?", a: "В среднем 9–11 часов с учётом остановок." },
        { q: "Что взять с собой?", a: "Удобную обувь, ветровку, воду и документы." }
      ]
    },
    ka: {
      title: "ყაზბეგი და სამხედრო გზა",
      subtitle: "მთის მარშრუტი პანორამული გაჩერებებით",
      destination: "საბოლოო გაჩერება: სტეფანწმინდა (ყაზბეგი) და გერგეტის სამება.",
      stops: [
        { name: "ანანურის ციხე", km: 65, desc: "გაჩერება წყალსაცავთან და ისტორიულ კომპლექსთან.", map: "https://maps.google.com/?q=Ananuri" },
        { name: "ხალხთა მეგობრობის თაღი", km: 120, desc: "გადმოსახედი ხეობაზე.", map: "https://maps.google.com/?q=Gudauri+Panorama" },
        { name: "გერგეტის სამება", km: 155, desc: "მარშრუტის საბოლოო წერტილი.", map: "https://maps.google.com/?q=Gergeti+Trinity+Church" }
      ],
      faq: [
        { q: "რამდენ ხანს გრძელდება ტური?", a: "საშუალოდ 9–11 საათი გაჩერებების ჩათვლით." },
        { q: "რა წავიღო თან?", a: "მოხერხებული ფეხსაცმელი, თბილი მოსაცმელი და წყალი." }
      ]
    },
    en: {
      title: "KAZBEGI & MILITARY HIGHWAY",
      subtitle: "Mountain route with scenic stops",
      destination: "Final stop: Stepantsminda (Kazbegi) and Gergeti Trinity Church.",
      stops: [
        { name: "Ananuri Fortress", km: 65, desc: "Photo stop by the reservoir and fortress.", map: "https://maps.google.com/?q=Ananuri" },
        { name: "Friendship Monument", km: 120, desc: "Panoramic overlook above the gorge.", map: "https://maps.google.com/?q=Gudauri+Panorama" },
        { name: "Gergeti Trinity Church", km: 155, desc: "Final stop facing Mount Kazbek.", map: "https://maps.google.com/?q=Gergeti+Trinity+Church" }
      ],
      faq: [
        { q: "How long is the tour?", a: "Around 9–11 hours including stops." },
        { q: "What should I bring?", a: "Comfortable shoes, a windbreaker, water, and ID." }
      ]
    }
  },
  2: {
    folder: "images/foto_tour_2",
    photos: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg"],
    ru: {
      title: "СОЛНЕЧНАЯ КАХЕТИЯ",
      subtitle: "Винные долины и старинные города",
      destination: "Конечная остановка: Сигнахи и винодельни Алазанской долины.",
      stops: [
        { name: "Монастырь Бодбе", km: 105, desc: "Спокойная остановка перед Сигнахи.", map: "https://maps.google.com/?q=Bodbe+Monastery" },
        { name: "Сигнахи", km: 112, desc: "Прогулка по крепостной стене и улочкам.", map: "https://maps.google.com/?q=Sighnaghi" }
      ],
      faq: [
        { q: "Есть ли дегустация?", a: "Да, тестовый вариант маршрута включает остановку у погреба." }
      ]
    },
    ka: {
      title: "მზიანი კახეთი",
      subtitle: "ღვინის ველები და ძველი ქალაქები",
      destination: "საბოლოო გაჩერება: სიღნაღი და ალაზნის ველი.",
      stops: [
        { name: "ბოდბის მონასტერი", km: 105, desc: "გაჩერება სიღნაღამდე.", map: "https://maps.google.com/?q=Bodbe+Monastery" },
        { name: "სიღნაღი", km: 112, desc: "გასეირნება გალავანზე და ქუჩებში.", map: "https://maps.google.com/?q=Sighnaghi" }
      ],
      faq: [
        { q: "არის დეგუსტაცია?", a: "დიახ, მარშრუტში გათვალისწინებულია გაჩერება მარანთან." }
      ]
    },
    en: {
      title: "SUNNY KAKHETI",
      subtitle: "Wine valleys and historic towns",
      destination: "Final stop: Sighnaghi and Alazani Valley wineries.",
      stops: [
        { name: "Bodbe Monastery", km: 105, desc: "Stop right before Sighnaghi.", map: "https://maps.google.com/?q=Bodbe+Monastery" },
        { name: "Sighnaghi", km: 112, desc: "Walk along the walls and old streets.", map: "https://maps.google.com/?q=Sighnaghi" }
      ],
      faq: [
        { q: "Is wine tasting included?", a: "Yes, sample stops at local cellars can be arranged." }
      ]
    }
  },
  3: {
    folder: "images/foto_tour_3",
    photos: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg"],
    ru: {
      title: "ТАЙНЫ СВАНЕТИИ",
      subtitle: "Высокогорные башни и маршруты",
      destination: "Конечная остановка: Местиа и окрестности Ушгули.",
      stops: [
        { name: "Ингурская ГЭС", km: 110, desc: "Панорамная остановка у плотины.", map: "https://maps.google.com/?q=Enguri+Dam" },
        { name: "Местиа", km: 240, desc: "Центр региона со сванскими башнями.", map: "https://maps.google.com/?q=Mestia" }
      ],
      faq: [
        { q: "Подходит ли для однодневной поездки?", a: "Обычно это многодневный маршрут, детали уточняются." }
      ]
    },
    ka: {
      title: "სვანეთის საიდუმლოებები",
      subtitle: "მაღალმთიანი კოშკები და მარშრუტები",
      destination: "საბოლოო გაჩერება: მესტია და უშგულის მიმდებარე ტერიტორია.",
      stops: [
        { name: "ენგურჰესი", km: 110, desc: "პანორამული გაჩერება კაშხალთან.", map: "https://maps.google.com/?q=Enguri+Dam" },
        { name: "მესტია", km: 240, desc: "რეგიონის ცენტრი კოშკებით.", map: "https://maps.google.com/?q=Mestia" }
      ],
      faq: [
        { q: "შესაძლებელია ერთდღიანად?", a: "ძირითადად მრავალდღიანი მარშრუტია, დეტალები ზუსტდება." }
      ]
    },
    en: {
      title: "MYSTERIES OF SVANETI",
      subtitle: "Alpine towers and mountain trails",
      destination: "Final stop: Mestia and the Ushguli area.",
      stops: [
        { name: "Enguri Dam", km: 110, desc: "Scenic stop by the dam.", map: "https://maps.google.com/?q=Enguri+Dam" },
        { name: "Mestia", km: 240, desc: "Main hub with Svan towers.", map: "https://maps.google.com/?q=Mestia" }
      ],
      faq: [
        { q: "Is it a single-day trip?", a: "Usually multi-day; exact schedule is confirmed on booking." }
      ]
    }
  }
};

function renderTour(lang) {
  const tourId = Number(document.body.dataset.tour || 1);
  const tour = toursData[tourId] || toursData[1];
  const dict = uiText[lang] || uiText.ru;
  const content = tour[lang] || tour.ru;

  document.documentElement.lang = lang;
  document.title = `${content.title} — Туры Бэки`;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.getElementById("tour-title").textContent = content.title;
  document.getElementById("tour-subtitle").textContent = content.subtitle;
  document.getElementById("tour-destination").textContent = content.destination;

  const stopsContainer = document.getElementById("route-stops");
  stopsContainer.innerHTML = content.stops
    .map(
      (stop, idx) => `
      <div class="route-stop">
        <div class="stop-num">${idx + 1}</div>
        <div>
          <h3>${stop.name}</h3>
          <span class="stop-distance">${stop.km} ${dict.kmSuffix}</span>
          <p class="stop-desc">${stop.desc}</p>
          <a href="${stop.map}" target="_blank" rel="noopener" class="map-btn">${dict.mapBtn}</a>
        </div>
      </div>
    `
    )
    .join("");

  const faqContainer = document.getElementById("faq-list");
  faqContainer.innerHTML = content.faq
    .map(
      (item) => `
      <div class="faq-item">
        <button type="button" class="faq-question">
          <span>${item.q}</span>
          <span class="faq-icon">▾</span>
        </button>
        <div class="faq-answer">${item.a}</div>
      </div>
    `
    )
    .join("");

  faqContainer.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });

  const pile = document.getElementById("photo-pile");
  const angles = [-5, 4, -3, 6, -6, 3];
  pile.innerHTML = tour.photos
    .map((file, i) => {
      const angle = angles[i % angles.length];
      const src = `${tour.folder}/${file}`;
      return `
        <div class="polaroid-photo" style="transform: rotate(${angle}deg);" data-src="${src}">
          <img src="${src}" alt="${content.title}" />
        </div>
      `;
    })
    .join("");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  pile.querySelectorAll(".polaroid-photo").forEach((card) => {
    card.addEventListener("click", () => {
      lightboxImg.src = card.dataset.src;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  localStorage.setItem("beka_tours_lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("beka_tours_lang") || "ru";
  renderTour(savedLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderTour(btn.dataset.lang);
    });
  });

  const lightbox = document.getElementById("lightbox");
  document.getElementById("lightbox-close").addEventListener("click", () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    }
  });
});
