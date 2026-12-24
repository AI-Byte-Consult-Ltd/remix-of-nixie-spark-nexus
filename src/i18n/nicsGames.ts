// Texts for /nics-games. Facts about AquaTerra World come from the game's own
// site and repository (aquaterra.aibyteconsult.com, aquaterra-the-education-metaverse):
// keep them in step with the game, and list only games that really exist.
export type GamesText = {
  badge: string;
  heading: string;
  subtitle: string;
  studioNote: string;
  featuredLabel: string;
  gameTagline: string;
  gameDesc: string;
  stats: { value: string; label: string }[];
  playCta: string;
  storeWindows: string;
  storeAndroid: string;
  featuresTitle: string;
  features: { title: string; desc: string }[];
  screensTitle: string;
  screenAlts: string[];
  nicsTitle: string;
  nicsDesc: string;
  nextTitle: string;
  nextDesc: string;
};

const en: GamesText = {
  badge: "NICS Games · game development by AI Byte Consult",
  heading: "NICS Games",
  subtitle: "The games studio of the NICS AI Ecosystem. We design, code and run our own games, and our own AI lives inside them.",
  studioNote: "AI Byte Consult is a game developer as well as an AI company: the same team that trains NICS from scratch builds the worlds, the economy and the servers of our games.",
  featuredLabel: "Our game",
  gameTagline: "A living simulation world, co-run by NICS AI",
  gameDesc: "Own land on a 640 × 640 world of continents, islands and ocean. Build, farm, trade in Tide and govern the city together with NICS AI. Free to play in the browser, on Windows and on Android.",
  stats: [
    { value: "640 × 640", label: "World map" },
    { value: "30+", label: "Districts" },
    { value: "1,000", label: "Tide for every newcomer" },
  ],
  playCta: "Play AquaTerra World free",
  storeWindows: "Microsoft Store",
  storeAndroid: "Google Play",
  featuresTitle: "What you do in AquaTerra",
  features: [
    { title: "Get your plot", desc: "Sign in with your email, receive 1,000 Tide and pick your first plot on land or water." },
    { title: "Build and produce", desc: "Build homes, towers and piers. Run farms, sea farms, factories and workshop lines." },
    { title: "Trade and travel", desc: "Sell on the city market, ship freight, sail between islands, race and play mini-games." },
    { title: "Grow and govern", desc: "Rise through career ranks, join guilds and vote in the Commonwealth with NICS AI." },
  ],
  screensTitle: "Inside the game",
  screenAlts: [
    "A living city on the ocean",
    "Life among other residents",
    "A city run with NICS AI",
    "The fogged lands of Terra Incognita",
    "Farms and industry",
    "Islands, sea and harbours",
  ],
  nicsTitle: "NICS AI inside the game",
  nicsDesc: "NICS, the company's own AI trained from scratch, is a co-ruler of AquaTerra: it gives residents daily quests and briefings and holds a seat on the Council. Every new release learns from how residents build, trade and play.",
  nextTitle: "More games",
  nextDesc: "AquaTerra World is our first game and it grows every week. New NICS Games titles will appear on this page when they are ready to play.",
};

const ru: GamesText = {
  badge: "NICS Games · разработка игр AI Byte Consult",
  heading: "NICS Games",
  subtitle: "Игровая студия экосистемы NICS AI. Мы сами придумываем, программируем и ведём свои игры, и внутри них живёт наш собственный ИИ.",
  studioNote: "AI Byte Consult не только ИИ-компания, но и разработчик игр: та же команда, что обучает NICS с нуля, строит миры, экономику и серверы наших игр.",
  featuredLabel: "Наша игра",
  gameTagline: "Живой мир-симуляция, которым управляет и NICS AI",
  gameDesc: "Владейте землёй в мире 640 × 640 из континентов, островов и океана. Стройте, ведите хозяйство, торгуйте за Tide и управляйте городом вместе с NICS AI. Бесплатно в браузере, на Windows и на Android.",
  stats: [
    { value: "640 × 640", label: "Карта мира" },
    { value: "30+", label: "Районов" },
    { value: "1 000", label: "Tide каждому новичку" },
  ],
  playCta: "Играть в AquaTerra World бесплатно",
  storeWindows: "Microsoft Store",
  storeAndroid: "Google Play",
  featuresTitle: "Что вы делаете в AquaTerra",
  features: [
    { title: "Получите участок", desc: "Войдите по почте, получите 1 000 Tide и выберите первый участок на суше или на воде." },
    { title: "Стройте и производите", desc: "Дома, башни и причалы. Фермы, морские фермы, заводы и мастерские." },
    { title: "Торгуйте и путешествуйте", desc: "Продавайте на городском рынке, возите грузы, плавайте между островами, участвуйте в гонках и мини-играх." },
    { title: "Растите и управляйте", desc: "Поднимайтесь по карьере, вступайте в гильдии и голосуйте в Содружестве вместе с NICS AI." },
  ],
  screensTitle: "Как выглядит игра",
  screenAlts: [
    "Живой город на океане",
    "Жизнь среди других жителей",
    "Город, которым управляет NICS AI",
    "Туманные земли Terra Incognita",
    "Фермы и промышленность",
    "Острова, море и гавани",
  ],
  nicsTitle: "NICS AI внутри игры",
  nicsDesc: "NICS, собственный ИИ компании, обученный с нуля, правит AquaTerra вместе с жителями: даёт ежедневные задания и сводки и занимает место в Совете. Каждая новая версия учится на том, как жители строят, торгуют и играют.",
  nextTitle: "Другие игры",
  nextDesc: "AquaTerra World — наша первая игра, и она растёт каждую неделю. Новые игры NICS Games появятся на этой странице, когда в них можно будет играть.",
};

const bg: GamesText = {
  badge: "NICS Games · разработка на игри от AI Byte Consult",
  heading: "NICS Games",
  subtitle: "Игровото студио на екосистемата NICS AI. Сами измисляме, програмираме и поддържаме своите игри, а вътре в тях живее нашият собствен ИИ.",
  studioNote: "AI Byte Consult е не само ИИ компания, но и разработчик на игри: същият екип, който обучава NICS от нулата, изгражда световете, икономиката и сървърите на нашите игри.",
  featuredLabel: "Нашата игра",
  gameTagline: "Жив симулационен свят, управляван заедно с NICS AI",
  gameDesc: "Притежавайте земя в свят 640 × 640 от континенти, острови и океан. Строете, стопанисвайте, търгувайте с Tide и управлявайте града заедно с NICS AI. Безплатно в браузъра, на Windows и на Android.",
  stats: [
    { value: "640 × 640", label: "Карта на света" },
    { value: "30+", label: "Квартала" },
    { value: "1 000", label: "Tide за всеки нов играч" },
  ],
  playCta: "Играйте AquaTerra World безплатно",
  storeWindows: "Microsoft Store",
  storeAndroid: "Google Play",
  featuresTitle: "Какво правите в AquaTerra",
  features: [
    { title: "Вземете парцел", desc: "Влезте с имейл, получете 1 000 Tide и изберете първия си парцел на суша или вода." },
    { title: "Строете и произвеждайте", desc: "Къщи, кули и кейове. Ферми, морски ферми, фабрики и работилници." },
    { title: "Търгувайте и пътувайте", desc: "Продавайте на градския пазар, превозвайте товари, плавайте между островите, състезавайте се и играйте мини игри." },
    { title: "Растете и управлявайте", desc: "Изкачвайте се в кариерата, влизайте в гилдии и гласувайте в Общността заедно с NICS AI." },
  ],
  screensTitle: "Как изглежда играта",
  screenAlts: [
    "Жив град на океана",
    "Живот сред другите жители",
    "Град, управляван с NICS AI",
    "Мъгливите земи на Terra Incognita",
    "Ферми и индустрия",
    "Острови, море и пристанища",
  ],
  nicsTitle: "NICS AI в играта",
  nicsDesc: "NICS, собственият ИИ на компанията, обучен от нулата, управлява AquaTerra заедно с жителите: дава ежедневни задачи и сводки и има място в Съвета. Всяка нова версия се учи от това как жителите строят, търгуват и играят.",
  nextTitle: "Още игри",
  nextDesc: "AquaTerra World е първата ни игра и расте всяка седмица. Новите игри на NICS Games ще се появят на тази страница, когато са готови за игра.",
};

export const GAMES_TEXT: Partial<Record<string, GamesText>> = { en, ru, bg };
