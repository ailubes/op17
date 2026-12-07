import type { AppLocale } from "@/lib/locale";

/*
 * Copy for the "Calibre 17" home page.
 * Facts verified December 2026 against CEV, LegaVolley, Volleyball World,
 * Wikipedia and Ukrainian sports press. Update the honours here when he wins more.
 */

export type Honour = { count: string; name: string; years: string };
export type Season = { year: string; title: string; text: string; trophy: string };

export type CalibreCopy = {
  nav: { story: string; honours: string; seasons: string; homes: string; gallery: string; shop: string; partners: string; menu: string; close: string };
  hero: { name: string; calibre: string; lede: string; story: string; shop: string; partners: string; dialLabel: string; photoAlt: string };
  caseback: { label: string; items: { k: string; v: string }[] };
  movement: { title: string; paragraphs: string[]; specTitle: string; spec: { k: string; v: string }[] };
  honours: { title: string; intro: string; items: Honour[]; awardsTitle: string; awards: Honour[] };
  seasons: { title: string; intro: string; items: Season[] };
  perugia: { title: string; paragraphs: string[]; figure: string; figureLabel: string; photoAlt: string };
  homes: { title: string; intro: string; a: { city: string; region: string; text: string }; b: { city: string; region: string; text: string }; family: string; familyAlt: string; fishingAlt: string };
  gallery: { title: string; items: { src: string; alt: string }[] };
  shop: { title: string; text: string; cta: string };
  partners: { title: string; text: string; submit: string; sending: string };
  credit: string;
  footer: { rights: string; privacy: string };
};

const honoursYears = {
  cwc: "2022 · 2023 · 2025",
  cl: "2025 · 2026",
  sc: "2024 · 2026",
  ci: "2022 · 2024",
};

export const calibreCopy: Record<AppLocale, CalibreCopy> = {
  en: {
    nav: { story: "Story", honours: "Honours", seasons: "Seasons", homes: "Two homes", gallery: "Gallery", shop: "Shop", partners: "Partners", menu: "Menu", close: "Close" },
    hero: {
      name: "Oleh Plotnytskyi",
      calibre: "Calibre 17",
      lede: "Left-handed outside hitter for Perugia and Ukraine. Three times club champion of the world, twice champion of Europe, built in the village of Letkivka.",
      story: "His story",
      shop: "Shop #17",
      partners: "Partnerships",
      dialLabel: "A watch dial marking his seasons from 2015 to 2026 and his honours around the edge",
      photoAlt: "Oleh Plotnytskyi spiking for Perugia",
    },
    caseback: { label: "Specification", items: [{ k: "No.", v: "17" }, { k: "Height", v: "195 cm" }, { k: "Spike", v: "345 cm" }, { k: "Perugia", v: "to 2028" }] },
    movement: {
      title: "The movement",
      paragraphs: [
        "Oleh Plotnytskyi was born on 5 June 1997 in Letkivka, Vinnytsia Oblast. Both his parents played volleyball, and his father Yurii was his first coach.",
        "He turned professional with Lokomotyv Kharkiv, was named MVP of the 2016 U20 European Championship, then moved to Italy with Vero Volley Monza in 2017. Since 2019 he has worn 17 for Sir Safety Perugia, the Block Devils.",
        "He captained Ukraine from 2018 to 2025, stepped away in March 2025, and came back to the national team in 2026. In 2026 he extended his Perugia contract to at least 2028.",
      ],
      specTitle: "Specification",
      spec: [
        { k: "Born", v: "5 June 1997, Letkivka" },
        { k: "Position", v: "Outside hitter" },
        { k: "Hand", v: "Left" },
        { k: "Height", v: "195 cm" },
        { k: "Spike reach", v: "345 cm" },
        { k: "Block reach", v: "320 cm" },
        { k: "Club", v: "Sir Safety Perugia, since 2019" },
        { k: "Country", v: "Ukraine, debut 2017" },
      ],
    },
    honours: {
      title: "Honours",
      intro: "Every title here was won with Perugia unless noted. The 2025/26 season brought four at once.",
      items: [
        { count: "3", name: "Club World Championship", years: honoursYears.cwc },
        { count: "2", name: "CEV Champions League", years: honoursYears.cl },
        { count: "2", name: "Italian Championship", years: honoursYears.sc },
        { count: "2", name: "Coppa Italia", years: honoursYears.ci },
        { count: "6", name: "Supercoppa Italiana", years: "2019 – 2025" },
        { count: "2", name: "Ukrainian Championship", years: "Lokomotyv, 2016 · 2017" },
      ],
      awardsTitle: "Individual awards",
      awards: [
        { count: "MVP", name: "Club World Championship", years: "2023" },
        { count: "Best", name: "Outside hitter, Champions League", years: "2025" },
        { count: "MVP", name: "Supercoppa Italiana", years: "2022" },
        { count: "Best", name: "Receiver, SuperLega", years: "2023" },
        { count: "MVP", name: "U20 European Championship", years: "2016" },
      ],
    },
    seasons: {
      title: "Season by season",
      intro: "Scroll and the dial turns with him.",
      items: [
        { year: "2015", title: "Lokomotyv Kharkiv", text: "Turns professional at 18 and wins the Ukrainian Cup and Championship in his first season." , trophy: "Ukrainian Cup and Championship" },
        { year: "2016", title: "U20 European MVP", text: "MVP and best outside spiker at the U20 European Championship, with silver for Ukraine." , trophy: "U20 European MVP" },
        { year: "2017", title: "Italy and Ukraine", text: "Debuts for the national team and joins Vero Volley Monza in the SuperLega." , trophy: "National team debut" },
        { year: "2018", title: "Captain at 21", text: "Takes the armband for Ukraine and keeps it for seven seasons." , trophy: "Captain's armband" },
        { year: "2019", title: "Perugia, number 17", text: "Signs for Sir Safety Perugia and wins the Supercoppa in his first months." , trophy: "Supercoppa Italiana" },
        { year: "2020", title: "Supercoppa again", text: "A second Supercoppa as Perugia settle among Italy's elite." , trophy: "Supercoppa Italiana" },
        { year: "2021", title: "European League silver", text: "Leads Ukraine to the final of the European League." , trophy: "European League silver" },
        { year: "2022", title: "World champions", text: "Coppa Italia, Supercoppa MVP, then Perugia's first Club World Championship in December." , trophy: "Club World Championship" },
        { year: "2023", title: "MVP of the world", text: "Club World champion again and MVP of the tournament. Best receiver in the SuperLega." , trophy: "Club World Championship, MVP" },
        { year: "2024", title: "The Italian treble", text: "Scudetto, Coppa Italia and Supercoppa in a single season." , trophy: "Scudetto, Coppa, Supercoppa" },
        { year: "2025", title: "Champions of Europe", text: "Perugia's first Champions League, in Łódź, with Oleh named best outside hitter. Club World champion a third time in Belém." , trophy: "Champions League" },
        { year: "2026", title: "The quadruple", text: "Champions League again in Turin and the Scudetto complete a four-trophy season. Back with Ukraine, signed in Perugia to 2028." , trophy: "Champions League, Scudetto" },
      ],
    },
    perugia: {
      title: "Block Devils",
      paragraphs: [
        "Perugia has been his home since 2019. In the PalaBarton he has long been called the idol of the hall.",
        "With the Block Devils he has won everything a club can win: Italy, Europe and the world. In 2025/26 they took four trophies in one season.",
      ],
      figure: "4",
      figureLabel: "trophies in 2025/26: Champions League, Scudetto, Supercoppa, Club World Championship",
      photoAlt: "Oleh Plotnytskyi in Perugia's red and black",
    },
    homes: {
      title: "Two homes, one player",
      intro: "Letkivka and Perugia keep different time. He carries both.",
      a: { city: "Letkivka", region: "Vinnytsia Oblast, Ukraine", text: "The village where he grew up between the volleyball court and the river, and where fishing taught him patience." },
      b: { city: "Perugia", region: "Umbria, Italy", text: "Where he lives with his wife Anna and their children, and where he says he feels like a Perugian." },
      family: "Family gives me strength. When I step on the court, I carry their love with me.",
      familyAlt: "Oleh Plotnytskyi with his family",
      fishingAlt: "Oleh Plotnytskyi fishing",
    },
    gallery: {
      title: "In motion",
      items: [
        { src: "/images/oleh-action-1.jpg", alt: "Attacking at the net" },
        { src: "/images/oleh-mvp.jpg", alt: "With an MVP trophy" },
        { src: "/images/oleh-action-2.jpg", alt: "In action for Perugia" },
        { src: "/images/oleh-celebration.jpg", alt: "Celebrating a point" },
        { src: "/images/oleh-action-3.jpg", alt: "Rising for a spike" },
      ],
    },
    shop: { title: "The #17 collection", text: "Official merchandise from Oleh's own store.", cta: "Visit the shop" },
    partners: { title: "Partnerships and press", text: "Brands, clubs, media and event organisers can reach Oleh's team here.", submit: "Send message", sending: "Sending…" },
    credit: "Photo: @JustSirPics",
    footer: { rights: "Official website of Oleh Plotnytskyi", privacy: "Privacy" },
  },

  uk: {
    nav: { story: "Історія", honours: "Нагороди", seasons: "Сезони", homes: "Два доми", gallery: "Галерея", shop: "Магазин", partners: "Партнерам", menu: "Меню", close: "Закрити" },
    hero: {
      name: "Олег Плотницький",
      calibre: "Калібр 17",
      lede: "Ліворукий догравальник «Перуджі» та збірної України. Триразовий клубний чемпіон світу, дворазовий переможець Ліги чемпіонів, родом із села Летківка.",
      story: "Його історія",
      shop: "Магазин #17",
      partners: "Партнерство",
      dialLabel: "Циферблат із сезонами з 2015 по 2026 рік і нагородами по колу",
      photoAlt: "Олег Плотницький атакує за «Перуджу»",
    },
    caseback: { label: "Характеристики", items: [{ k: "№", v: "17" }, { k: "Зріст", v: "195 см" }, { k: "Атака", v: "345 см" }, { k: "Перуджа", v: "до 2028" }] },
    movement: {
      title: "Механізм",
      paragraphs: [
        "Олег Плотницький народився 5 червня 1997 року в Летківці на Вінниччині. Обоє батьків грали у волейбол, а батько Юрій став його першим тренером.",
        "Професійну кар'єру почав у харківському «Локомотиві», у 2016 році став MVP юніорського чемпіонату Європи, а у 2017-му переїхав до Італії, у «Веро Воллей Монца». З 2019 року грає під номером 17 за «Сір Сейфеті Перуджа».",
        "З 2018 по 2025 рік був капітаном збірної України, у березні 2025 року оголосив про паузу, а у 2026-му повернувся до національної команди. Того ж року продовжив контракт із «Перуджею» щонайменше до 2028 року.",
      ],
      specTitle: "Характеристики",
      spec: [
        { k: "Народився", v: "5 червня 1997, Летківка" },
        { k: "Амплуа", v: "Догравальник" },
        { k: "Рука", v: "Ліва" },
        { k: "Зріст", v: "195 см" },
        { k: "Висота атаки", v: "345 см" },
        { k: "Висота блоку", v: "320 см" },
        { k: "Клуб", v: "«Сір Сейфеті Перуджа», з 2019" },
        { k: "Збірна", v: "Україна, дебют 2017" },
      ],
    },
    honours: {
      title: "Нагороди",
      intro: "Усі титули здобуті з «Перуджею», якщо не вказано інше. Сезон 2025/26 приніс чотири трофеї одразу.",
      items: [
        { count: "3", name: "Клубний чемпіонат світу", years: honoursYears.cwc },
        { count: "2", name: "Ліга чемпіонів ЄКВ", years: honoursYears.cl },
        { count: "2", name: "Чемпіонат Італії", years: honoursYears.sc },
        { count: "2", name: "Кубок Італії", years: honoursYears.ci },
        { count: "6", name: "Суперкубок Італії", years: "2019 – 2025" },
        { count: "2", name: "Чемпіонат України", years: "«Локомотив», 2016 · 2017" },
      ],
      awardsTitle: "Особисті нагороди",
      awards: [
        { count: "MVP", name: "Клубний чемпіонат світу", years: "2023" },
        { count: "Кращий", name: "Догравальник Ліги чемпіонів", years: "2025" },
        { count: "MVP", name: "Суперкубок Італії", years: "2022" },
        { count: "Кращий", name: "Приймальний Суперліги", years: "2023" },
        { count: "MVP", name: "Чемпіонат Європи U20", years: "2016" },
      ],
    },
    seasons: {
      title: "Сезон за сезоном",
      intro: "Гортайте, і циферблат обертається разом із ним.",
      items: [
        { year: "2015", title: "«Локомотив» Харків", text: "Стає професіоналом у 18 і в першому ж сезоні виграє Кубок і чемпіонат України." , trophy: "Кубок і чемпіонат України" },
        { year: "2016", title: "MVP Європи U20", text: "MVP і найкращий догравальник юніорського Євро, срібло для України." , trophy: "MVP Євро U20" },
        { year: "2017", title: "Італія та збірна", text: "Дебютує за збірну і переходить до «Монци» в італійську Суперлігу." , trophy: "Дебют у збірній" },
        { year: "2018", title: "Капітан у 21", text: "Отримує капітанську пов'язку збірної та носить її сім сезонів." , trophy: "Капітанська пов'язка" },
        { year: "2019", title: "«Перуджа», номер 17", text: "Підписує контракт із «Перуджею» і одразу виграє Суперкубок." , trophy: "Суперкубок Італії" },
        { year: "2020", title: "Знову Суперкубок", text: "Другий Суперкубок, «Перуджа» серед еліти Італії." , trophy: "Суперкубок Італії" },
        { year: "2021", title: "Срібло Євроліги", text: "Виводить Україну до фіналу Євроліги." , trophy: "Срібло Євроліги" },
        { year: "2022", title: "Чемпіони світу", text: "Кубок Італії, MVP Суперкубка, а в грудні перший для «Перуджі» клубний чемпіонат світу." , trophy: "Клубний чемпіонат світу" },
        { year: "2023", title: "MVP світу", text: "Знову клубний чемпіон світу і MVP турніру. Найкращий приймальний Суперліги." , trophy: "Клубний чемпіонат світу, MVP" },
        { year: "2024", title: "Італійський требл", text: "Скудетто, Кубок і Суперкубок Італії за один сезон." , trophy: "Скудетто, Кубок, Суперкубок" },
        { year: "2025", title: "Чемпіони Європи", text: "Перша Ліга чемпіонів «Перуджі» в Лодзі, Олег найкращий догравальник. Утретє клубний чемпіон світу в Белені." , trophy: "Ліга чемпіонів" },
        { year: "2026", title: "Квадрупл", text: "Ще одна Ліга чемпіонів у Турині та скудетто завершують сезон із чотирма трофеями. Повернення до збірної, контракт до 2028." , trophy: "Ліга чемпіонів, скудетто" },
      ],
    },
    perugia: {
      title: "Block Devils",
      paragraphs: [
        "«Перуджа» його дім із 2019 року. У PalaBarton його давно називають кумиром арени.",
        "Із «Блок Девілз» він виграв усе, що може виграти клуб: Італію, Європу і світ. У сезоні 2025/26 команда взяла чотири трофеї.",
      ],
      figure: "4",
      figureLabel: "трофеї сезону 2025/26: Ліга чемпіонів, скудетто, Суперкубок, клубний чемпіонат світу",
      photoAlt: "Олег Плотницький у червоно-чорній формі «Перуджі»",
    },
    homes: {
      title: "Два доми, один гравець",
      intro: "Летківка і Перуджа живуть у різному часі. Він носить обидва.",
      a: { city: "Летківка", region: "Вінницька область, Україна", text: "Село, де він ріс між волейбольним майданчиком і річкою, а риболовля навчила його терпіння." },
      b: { city: "Перуджа", region: "Умбрія, Італія", text: "Тут він живе з дружиною Анною та дітьми і каже, що почувається справжнім перуджинцем." },
      family: "Сім'я дає мені силу. Виходячи на майданчик, я несу їхню любов із собою.",
      familyAlt: "Олег Плотницький із родиною",
      fishingAlt: "Олег Плотницький на риболовлі",
    },
    gallery: {
      title: "У русі",
      items: [
        { src: "/images/oleh-action-1.jpg", alt: "Атака біля сітки" },
        { src: "/images/oleh-mvp.jpg", alt: "З трофеєм MVP" },
        { src: "/images/oleh-action-2.jpg", alt: "У грі за «Перуджу»" },
        { src: "/images/oleh-celebration.jpg", alt: "Радість після очка" },
        { src: "/images/oleh-action-3.jpg", alt: "Стрибок на атаку" },
      ],
    },
    shop: { title: "Колекція #17", text: "Офіційний мерч із власного магазину Олега.", cta: "До магазину" },
    partners: { title: "Партнерство та преса", text: "Бренди, клуби, медіа та організатори подій можуть звернутися до команди Олега тут.", submit: "Надіслати повідомлення", sending: "Надсилаємо…" },
    credit: "Фото: @JustSirPics",
    footer: { rights: "Офіційний сайт Олега Плотницького", privacy: "Конфіденційність" },
  },

  it: {
    nav: { story: "Storia", honours: "Palmarès", seasons: "Stagioni", homes: "Due case", gallery: "Galleria", shop: "Shop", partners: "Partner", menu: "Menu", close: "Chiudi" },
    hero: {
      name: "Oleh Plotnytskyi",
      calibre: "Calibro 17",
      lede: "Schiacciatore mancino di Perugia e dell'Ucraina. Tre volte campione del mondo per club, due volte campione d'Europa, cresciuto nel villaggio di Letkivka.",
      story: "La sua storia",
      shop: "Shop #17",
      partners: "Partnership",
      dialLabel: "Un quadrante che segna le sue stagioni dal 2015 al 2026, con il palmarès lungo il bordo",
      photoAlt: "Oleh Plotnytskyi in attacco con Perugia",
    },
    caseback: { label: "Scheda tecnica", items: [{ k: "N.", v: "17" }, { k: "Altezza", v: "195 cm" }, { k: "Schiacciata", v: "345 cm" }, { k: "Perugia", v: "fino al 2028" }] },
    movement: {
      title: "Il movimento",
      paragraphs: [
        "Oleh Plotnytskyi è nato il 5 giugno 1997 a Letkivka, nell'oblast di Vinnycja. Entrambi i genitori giocavano a pallavolo e il padre Yurii è stato il suo primo allenatore.",
        "Professionista con la Lokomotyv Kharkiv, MVP dell'Europeo Under 20 nel 2016, nel 2017 arriva in Italia con la Vero Volley Monza. Dal 2019 indossa il 17 della Sir Safety Perugia, i Block Devils.",
        "Capitano dell'Ucraina dal 2018 al 2025, si è fermato nel marzo 2025 ed è tornato in nazionale nel 2026. Nel 2026 ha rinnovato con Perugia almeno fino al 2028.",
      ],
      specTitle: "Scheda tecnica",
      spec: [
        { k: "Nato", v: "5 giugno 1997, Letkivka" },
        { k: "Ruolo", v: "Schiacciatore" },
        { k: "Mano", v: "Sinistra" },
        { k: "Altezza", v: "195 cm" },
        { k: "Schiacciata", v: "345 cm" },
        { k: "Muro", v: "320 cm" },
        { k: "Club", v: "Sir Safety Perugia, dal 2019" },
        { k: "Nazionale", v: "Ucraina, esordio 2017" },
      ],
    },
    honours: {
      title: "Palmarès",
      intro: "Tutti i titoli sono stati vinti con Perugia, salvo dove indicato. La stagione 2025/26 ne ha portati quattro insieme.",
      items: [
        { count: "3", name: "Mondiale per club", years: honoursYears.cwc },
        { count: "2", name: "CEV Champions League", years: honoursYears.cl },
        { count: "2", name: "Scudetto", years: honoursYears.sc },
        { count: "2", name: "Coppa Italia", years: honoursYears.ci },
        { count: "6", name: "Supercoppa Italiana", years: "2019 – 2025" },
        { count: "2", name: "Campionato ucraino", years: "Lokomotyv, 2016 · 2017" },
      ],
      awardsTitle: "Premi individuali",
      awards: [
        { count: "MVP", name: "Mondiale per club", years: "2023" },
        { count: "Miglior", name: "Schiacciatore, Champions League", years: "2025" },
        { count: "MVP", name: "Supercoppa Italiana", years: "2022" },
        { count: "Miglior", name: "Ricevitore, SuperLega", years: "2023" },
        { count: "MVP", name: "Europeo Under 20", years: "2016" },
      ],
    },
    seasons: {
      title: "Stagione per stagione",
      intro: "Scorri e il quadrante gira con lui.",
      items: [
        { year: "2015", title: "Lokomotyv Kharkiv", text: "Professionista a 18 anni, vince Coppa e campionato ucraino alla prima stagione." , trophy: "Coppa e campionato ucraino" },
        { year: "2016", title: "MVP europeo Under 20", text: "MVP e miglior schiacciatore all'Europeo Under 20, argento per l'Ucraina." , trophy: "MVP Europeo Under 20" },
        { year: "2017", title: "Italia e nazionale", text: "Esordisce in nazionale e passa alla Vero Volley Monza in SuperLega." , trophy: "Esordio in nazionale" },
        { year: "2018", title: "Capitano a 21 anni", text: "Prende la fascia dell'Ucraina e la tiene per sette stagioni." , trophy: "Fascia da capitano" },
        { year: "2019", title: "Perugia, numero 17", text: "Firma con la Sir Safety Perugia e vince subito la Supercoppa." , trophy: "Supercoppa Italiana" },
        { year: "2020", title: "Ancora Supercoppa", text: "Seconda Supercoppa, Perugia tra le grandi d'Italia." , trophy: "Supercoppa Italiana" },
        { year: "2021", title: "Argento in European League", text: "Porta l'Ucraina in finale di European League." , trophy: "Argento European League" },
        { year: "2022", title: "Campioni del mondo", text: "Coppa Italia, MVP di Supercoppa e a dicembre il primo Mondiale per club di Perugia." , trophy: "Mondiale per club" },
        { year: "2023", title: "MVP del mondo", text: "Di nuovo campione del mondo per club e MVP del torneo. Miglior ricevitore della SuperLega." , trophy: "Mondiale per club, MVP" },
        { year: "2024", title: "Il triplete", text: "Scudetto, Coppa Italia e Supercoppa nella stessa stagione." , trophy: "Scudetto, Coppa, Supercoppa" },
        { year: "2025", title: "Campioni d'Europa", text: "La prima Champions League di Perugia a Łódź, Oleh miglior schiacciatore. Terzo Mondiale per club a Belém." , trophy: "Champions League" },
        { year: "2026", title: "Il poker", text: "La seconda Champions a Torino e lo scudetto chiudono una stagione da quattro trofei. Di nuovo in nazionale, a Perugia fino al 2028." , trophy: "Champions League, Scudetto" },
      ],
    },
    perugia: {
      title: "Block Devils",
      paragraphs: [
        "Perugia è casa sua dal 2019. Al PalaBarton è da tempo l'idolo del palazzetto.",
        "Con i Block Devils ha vinto tutto ciò che un club può vincere: Italia, Europa e mondo. Nel 2025/26 quattro trofei in una stagione.",
      ],
      figure: "4",
      figureLabel: "trofei nel 2025/26: Champions League, Scudetto, Supercoppa, Mondiale per club",
      photoAlt: "Oleh Plotnytskyi in rossonero",
    },
    homes: {
      title: "Due case, un giocatore",
      intro: "Letkivka e Perugia hanno orari diversi. Lui li porta entrambi.",
      a: { city: "Letkivka", region: "Oblast di Vinnycja, Ucraina", text: "Il villaggio dove è cresciuto tra il campo da pallavolo e il fiume, e dove la pesca gli ha insegnato la pazienza." },
      b: { city: "Perugia", region: "Umbria, Italia", text: "Dove vive con la moglie Anna e i figli, e dove dice di sentirsi un perugino." },
      family: "La famiglia mi dà forza. Quando entro in campo, porto con me il loro amore.",
      familyAlt: "Oleh Plotnytskyi con la famiglia",
      fishingAlt: "Oleh Plotnytskyi a pesca",
    },
    gallery: {
      title: "In movimento",
      items: [
        { src: "/images/oleh-action-1.jpg", alt: "In attacco a rete" },
        { src: "/images/oleh-mvp.jpg", alt: "Con il trofeo di MVP" },
        { src: "/images/oleh-action-2.jpg", alt: "In campo con Perugia" },
        { src: "/images/oleh-celebration.jpg", alt: "Esultanza dopo un punto" },
        { src: "/images/oleh-action-3.jpg", alt: "In salto per la schiacciata" },
      ],
    },
    shop: { title: "La collezione #17", text: "Merchandising ufficiale dallo store di Oleh.", cta: "Vai allo shop" },
    partners: { title: "Partnership e stampa", text: "Brand, club, media e organizzatori di eventi possono contattare qui il team di Oleh.", submit: "Invia messaggio", sending: "Invio in corso…" },
    credit: "Foto: @JustSirPics",
    footer: { rights: "Sito ufficiale di Oleh Plotnytskyi", privacy: "Privacy" },
  },
};

export const getCalibreCopy = (locale: AppLocale) => calibreCopy[locale] ?? calibreCopy.en;
