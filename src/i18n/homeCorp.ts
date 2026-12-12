/*
 * Home page texts added 2026-12-12 (Alexander: the home page should read like a
 * company running its own projects): the numbers strip under «Our Work in Action»
 * and the layer names of the «Our Ecosystem» stack. English when a language is missing.
 * Numbers are real: 3 own models (Language, Vision, Trading), 3 Microsoft Store apps
 * (src/i18n/windowsApp.ts), 8 project cards, company founded 2011.
 */
export interface HomeCorpWords {
  stats: { models: string; store: string; projects: string; founded: string };
  layers: { core: string; live: string; dev: string };
  /** Rows of «Our Work in Action». */
  work: { flagship: string; platforms: string; services: string };
}

export const homeCorp: Record<string, HomeCorpWords> = {
  en: { stats: { models: "Own AI models, built from scratch", store: "Apps on Microsoft Store", projects: "Projects in our portfolio", founded: "Founded" }, layers: { core: "Core intelligence", live: "Live platforms", dev: "In development" }, work: { flagship: "Flagship projects", platforms: "Live platforms", services: "Products & services" } },
  ru: { stats: { models: "Собственные модели ИИ, с нуля", store: "Приложения в Microsoft Store", projects: "Проектов в портфеле", founded: "Год основания" }, layers: { core: "Ядро интеллекта", live: "Работающие платформы", dev: "В разработке" }, work: { flagship: "Флагманские проекты", platforms: "Работающие платформы", services: "Продукты и услуги" } },
  bg: { stats: { models: "Собствени AI модели, от нулата", store: "Приложения в Microsoft Store", projects: "Проекта в портфолиото", founded: "Година на основаване" }, layers: { core: "Ядро на интелекта", live: "Работещи платформи", dev: "В разработка" }, work: { flagship: "Флагмански проекти", platforms: "Работещи платформи", services: "Продукти и услуги" } },
  de: { stats: { models: "Eigene KI-Modelle, von Grund auf", store: "Apps im Microsoft Store", projects: "Projekte im Portfolio", founded: "Gegründet" }, layers: { core: "Kernintelligenz", live: "Live-Plattformen", dev: "In Entwicklung" }, work: { flagship: "Flaggschiff-Projekte", platforms: "Live-Plattformen", services: "Produkte & Services" } },
  es: { stats: { models: "Modelos de IA propios, desde cero", store: "Apps en Microsoft Store", projects: "Proyectos en cartera", founded: "Fundada" }, layers: { core: "Inteligencia central", live: "Plataformas activas", dev: "En desarrollo" }, work: { flagship: "Proyectos insignia", platforms: "Plataformas activas", services: "Productos y servicios" } },
  fr: { stats: { models: "Modèles d'IA propres, créés de zéro", store: "Applications sur le Microsoft Store", projects: "Projets en portefeuille", founded: "Fondée en" }, layers: { core: "Intelligence centrale", live: "Plateformes en ligne", dev: "En développement" }, work: { flagship: "Projets phares", platforms: "Plateformes en ligne", services: "Produits et services" } },
  it: { stats: { models: "Modelli di IA propri, da zero", store: "App su Microsoft Store", projects: "Progetti in portfolio", founded: "Fondata" }, layers: { core: "Intelligenza centrale", live: "Piattaforme attive", dev: "In sviluppo" }, work: { flagship: "Progetti di punta", platforms: "Piattaforme attive", services: "Prodotti e servizi" } },
  pl: { stats: { models: "Własne modele AI, od zera", store: "Aplikacje w Microsoft Store", projects: "Projektów w portfolio", founded: "Rok założenia" }, layers: { core: "Rdzeń inteligencji", live: "Działające platformy", dev: "W rozwoju" }, work: { flagship: "Projekty flagowe", platforms: "Działające platformy", services: "Produkty i usługi" } },
  pt: { stats: { models: "Modelos de IA próprios, do zero", store: "Apps na Microsoft Store", projects: "Projetos no portfólio", founded: "Fundada" }, layers: { core: "Inteligência central", live: "Plataformas ativas", dev: "Em desenvolvimento" }, work: { flagship: "Projetos principais", platforms: "Plataformas ativas", services: "Produtos e serviços" } },
  tr: { stats: { models: "Sıfırdan kendi yapay zekâ modellerimiz", store: "Microsoft Store'daki uygulamalar", projects: "Portföydeki proje", founded: "Kuruluş" }, layers: { core: "Çekirdek zekâ", live: "Yayındaki platformlar", dev: "Geliştirmede" }, work: { flagship: "Amiral gemisi projeler", platforms: "Yayındaki platformlar", services: "Ürünler ve hizmetler" } },
  zh: { stats: { models: "从零打造的自有 AI 模型", store: "Microsoft Store 上架应用", projects: "项目组合中的项目", founded: "成立年份" }, layers: { core: "核心智能", live: "运行中的平台", dev: "开发中" }, work: { flagship: "旗舰项目", platforms: "运行中的平台", services: "产品与服务" } },
  ar: { stats: { models: "نماذج ذكاء اصطناعي خاصة بنا من الصفر", store: "تطبيقات في Microsoft Store", projects: "مشاريع في محفظتنا", founded: "سنة التأسيس" }, layers: { core: "الذكاء الأساسي", live: "منصات تعمل", dev: "قيد التطوير" }, work: { flagship: "المشاريع الرئيسية", platforms: "منصات تعمل", services: "منتجات وخدمات" } },
};
