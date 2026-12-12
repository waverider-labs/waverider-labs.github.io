import siteData from '../data/site-data.json';

export const languages = {
  en: 'English',
  es: 'Español',
} as const;

export const defaultLang = 'en' as const;

export type Lang = keyof typeof languages;

const gameName = siteData.name;

export const ui = {
  en: {
    'nav.home': 'Play',
    'nav.similarGames': 'Similar Games',
    'nav.howToPlay': 'How to Play',
    'nav.controls': 'Controls',
    'nav.about': 'About',
    'nav.openMenu': 'Open navigation menu',
    'nav.closeMenu': 'Close navigation menu',
    'nav.mainNav': 'Main navigation',
    'nav.mobileNav': 'Mobile navigation',

    'cta.playNow': 'Play Now',
    'cta.playFree': `Play ${gameName} Free`,

    'lang.switch': 'Language',
    'lang.en': 'English',
    'lang.es': 'Español',

    'game.frameTitle': `${gameName} game`,
    'game.posterAlt': 'online browser game cover',
    'game.play': 'Click to play',
    'game.playHint': 'Loads instantly in your browser. No download or login required.',
    'game.loading': 'Loading game…',
    'game.loadingNote': 'Game assets are loading — click inside the frame once ready.',
    'game.fullscreen': 'Fullscreen',
    'game.exitFullscreen': 'Exit fullscreen',
    'game.theater': 'Theater',
    'game.exitTheater': 'Exit theater',
    'game.openTab': 'Open in new tab',
    'game.reload': 'Reload',

    'home.stepsTitle': 'Quick Start Guide',
    'home.step1Title': 'Launch in one click',
    'home.step1Desc': 'Press the Play button above to load the HTML5 game engine directly in your browser.',
    'home.step2Title': 'Master the controls',
    'home.step2Desc': 'Click inside the game frame to focus keyboard or mouse input, and switch to Fullscreen or Theater mode anytime.',
    'home.step3Title': 'Beat your high score',
    'home.step3Desc': 'Stay focused on timing and obstacles — use Reload for an instant fresh run or try similar themed games below.',

    'common.home': 'Home',
    'common.backToGame': 'Back to the game',
    'common.faqTitle': 'Frequently asked questions',

    'footer.about': `About ${gameName}`,
    'footer.aboutText': `Play ${gameName} free online in your browser. Instant HTML5 gameplay with no downloads, no login, and no installation.`,
    'footer.game': 'Game',
    'footer.site': 'Site',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    'footer.rights': 'All rights reserved.',

    'notFound.title': 'Page not found',
    'notFound.text': `That page does not exist — head back to play ${gameName}.`,
    'notFound.cta': `Play ${gameName}`,

    'games.railTitle': 'Similar Games',
    'games.viewAll': 'View all',
    'games.proTipLabel': 'Pro Tip:',
    'games.proTipText': 'Click inside the game window to focus keyboard controls, or hit Fullscreen.',
    'games.sectionTitle': `Games Similar to ${gameName}`,
    'games.sectionDesc': 'Hand-picked browser games in the same theme — free and instant to play.',
    'games.moreTitle': 'More Similar Games',
    'games.aboutGame': 'About',
    'games.controlsTitle': 'Controls',
    'games.backToMain': `Back to ${gameName}`,
    'ads.label': 'Advertisement',
  },
  es: {
    'nav.home': 'Jugar',
    'nav.similarGames': 'Juegos similares',
    'nav.howToPlay': 'Cómo jugar',
    'nav.controls': 'Controles',
    'nav.about': 'Acerca de',
    'nav.openMenu': 'Abrir menú de navegación',
    'nav.closeMenu': 'Cerrar menú de navegación',
    'nav.mainNav': 'Navegación principal',
    'nav.mobileNav': 'Navegación móvil',

    'cta.playNow': 'Jugar ahora',
    'cta.playFree': `Juega ${gameName} gratis`,

    'lang.switch': 'Idioma',
    'lang.en': 'English',
    'lang.es': 'Español',

    'game.frameTitle': `Juego ${gameName}`,
    'game.posterAlt': 'portada del juego de navegador',
    'game.play': 'Haz clic para jugar',
    'game.playHint': 'Carga al instante en tu navegador. Sin descargas ni registro.',
    'game.loading': 'Cargando juego…',
    'game.loadingNote': 'Cargando recursos del juego — haz clic dentro cuando esté listo.',
    'game.fullscreen': 'Pantalla completa',
    'game.exitFullscreen': 'Salir de pantalla completa',
    'game.theater': 'Modo teatro',
    'game.exitTheater': 'Salir de teatro',
    'game.openTab': 'Abrir en pestaña nueva',
    'game.reload': 'Recargar',

    'home.stepsTitle': 'Guía rápida',
    'home.step1Title': 'Inicia en un clic',
    'home.step1Desc': 'Pulsa el botón Jugar arriba para cargar el motor HTML5 directamente en tu navegador.',
    'home.step2Title': 'Domina los controles',
    'home.step2Desc': 'Haz clic dentro del juego para activar teclado o ratón y usa Pantalla completa o Modo teatro cuando quieras.',
    'home.step3Title': 'Supera tu récord',
    'home.step3Desc': 'Mejora tu ritmo en cada partida, pulsa Recargar para reiniciar al instante o prueba juegos similares abajo.',

    'common.home': 'Inicio',
    'common.backToGame': 'Volver al juego',
    'common.faqTitle': 'Preguntas frecuentes',

    'footer.about': `Acerca de ${gameName}`,
    'footer.aboutText': `Juega a ${gameName} gratis online en tu navegador. Partidas instantáneas en HTML5 sin descargas ni registro.`,
    'footer.game': 'Juego',
    'footer.site': 'Sitio',
    'footer.privacy': 'Política de privacidad',
    'footer.terms': 'Términos de uso',
    'footer.rights': 'Todos los derechos reservados.',

    'notFound.title': 'Página no encontrada',
    'notFound.text': `Esa página no existe — vuelve para jugar a ${gameName}.`,
    'notFound.cta': `Jugar ${gameName}`,

    'games.railTitle': 'Juegos similares',
    'games.viewAll': 'Ver todos',
    'games.proTipLabel': 'Consejo:',
    'games.proTipText': 'Haz clic dentro del juego para activar los controles o usa Pantalla completa.',
    'games.sectionTitle': `Juegos similares a ${gameName}`,
    'games.sectionDesc': 'Juegos de navegador seleccionados de la misma temática, gratis y al instante.',
    'games.moreTitle': 'Más juegos similares',
    'games.aboutGame': 'Acerca de',
    'games.controlsTitle': 'Controles',
    'games.backToMain': `Volver a ${gameName}`,
    'ads.label': 'Publicidad',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];
