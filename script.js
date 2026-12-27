const translations = {
  ru: {
    pageTitle: "Туры Бэки",
    siteTitle: "ТУРЫ БЭКИ",
    siteSubtitle: "Экскурсии и путешествия по Грузии",
    toursTitle: "НАШИ ТУРЫ",
    tour1Title: "1. Казбеги и Военно-Грузинская дорога",
    tour1Desc:
      "Ананури, Гудаури, Гергети и панорамные виды Кавказских гор. Отличный маршрут на целый день с комфортными остановками для фото.",
    tour2Title: "2. Солнечная Кахетия — край вина",
    tour2Desc:
      "Сигнахи, монастырь Бодбе и Алазанская долина. Прогулка по старинным улочкам, дегустация домашнего вина и традиционная грузинская кухня.",
    tour3Title: "3. Тайны Сванетии и древние башни",
    tour3Desc:
      "Местиа, Ушгули и знаменитые сванские башни среди заснеженных вершин. Настоящее горное приключение и чистейший воздух.",
    detailsBtn: "Подробнее",
    contactsTitle: "СВЯЗАТЬСЯ С НАМИ",
    transportTitle: "ТРАНСПОРТ ПОД<br />ЛЮБУЮ КОМПАНИЮ",
    transportSubtitle: "Комфортные минивэны и автобусы с опытными гидами-водителями",
    footerText: "© 2026 Туры Бэки — Все права защищены"
  },
  ka: {
    pageTitle: "ბექას ტურები",
    siteTitle: "ბექას ტურები",
    siteSubtitle: "ექსკურსიები და მოგზაურობა საქართველოში",
    toursTitle: "ჩვენი ტურები",
    tour1Title: "1. ყაზბეგი და სამხედრო გზა",
    tour1Desc:
      "ანანური, გუდაური, გერგეტი და კავკასიონის პანორამული ხედები. შესანიშნავი ერთდღიანი მარშრუტი კომფორტული გაჩერებებით.",
    tour2Title: "2. მზიანი კახეთი — ღვინის მხარე",
    tour2Desc:
      "სიღნაღი, ბოდბის მონასტერი და ალაზნის ველი. სეირნობა ძველ ქუჩებში, ღვინის დეგუსტაცია და ტრადიციული ქართული სამზარეულო.",
    tour3Title: "3. სვანეთის საიდუმლოებები და კოშკები",
    tour3Desc:
      "მესტია, უშგული და ცნობილი სვანური კოშკები დათოვლილი მწვერვალების ფონზე. ნამდვილი მთის თავგადასავალი და სუფთა ჰაერი.",
    detailsBtn: "დეტალურად",
    contactsTitle: "დაგვიკავშირდით",
    transportTitle: "ტრანსპორტი ნებისმიერი<br />კომპანიისთვის",
    transportSubtitle: "კომფორტული მინივენები და ავტობუსები გამოცდილი გიდ-მძღოლებით",
    footerText: "© 2026 ბექას ტურები — ყველა უფლება დაცულია"
  },
  en: {
    pageTitle: "Beka's Tours",
    siteTitle: "BEKA'S TOURS",
    siteSubtitle: "Excursions and trips across Georgia",
    toursTitle: "OUR TOURS",
    tour1Title: "1. Kazbegi & Georgian Military Highway",
    tour1Desc:
      "Ananuri, Gudauri, Gergeti, and panoramic views of the Caucasus Mountains. A great full-day route with comfortable photo stops.",
    tour2Title: "2. Sunny Kakheti — Land of Wine",
    tour2Desc:
      "Sighnaghi, Bodbe Monastery, and the Alazani Valley. A walk through historic streets, local wine tasting, and traditional Georgian food.",
    tour3Title: "3. Mysteries of Svaneti & Ancient Towers",
    tour3Desc:
      "Mestia, Ushguli, and iconic Svan towers surrounded by snowy peaks. A true mountain adventure with crisp alpine air.",
    detailsBtn: "Learn More",
    contactsTitle: "CONTACT US",
    transportTitle: "TRANSPORT FOR<br />ANY GROUP SIZE",
    transportSubtitle: "Comfortable minivans and buses with experienced driver-guides",
    footerText: "© 2026 Beka's Tours — All rights reserved"
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.ru;

  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  // Сохраняем выбор языка для других страниц сайта
  localStorage.setItem("beka_tours_lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("beka_tours_lang") || "ru";
  setLanguage(savedLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });
});
