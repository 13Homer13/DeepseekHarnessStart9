import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.2-rc.5:1',
  releaseNotes: {
    en_US:
      'The web interface password gate is now always on at the StartOS proxy: until you run Set Web Interface Password it admits nobody, and nothing changes once a password is set. Also includes DeepSeek Harness 0.2.2-rc.5: better handling of unexpected model responses, and web search on DeepSeek models now uses DeepSeek server-side search with no per-search charge. Full release notes: https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5',
    es_ES:
      'La puerta de contraseña de la interfaz web ahora está siempre activa en el proxy de StartOS: hasta que ejecutes Establecer la contraseña de la interfaz web no admite a nadie, y nada cambia una vez establecida la contraseña. Incluye también DeepSeek Harness 0.2.2-rc.5: mejor manejo de respuestas inesperadas del modelo, y la búsqueda web en modelos de DeepSeek ahora usa la búsqueda del lado del servidor de DeepSeek, sin cargo por búsqueda. Notas de versión completas: https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5',
    de_DE:
      'Die Passwortschranke der Weboberfläche ist jetzt immer am StartOS-Proxy aktiv: Bis du Passwort für die Weboberfläche festlegen ausführst, lässt sie niemanden durch, und nach dem Setzen eines Passworts ändert sich nichts. Enthält außerdem DeepSeek Harness 0.2.2-rc.5: besserer Umgang mit unerwarteten Modellantworten, und die Websuche bei DeepSeek-Modellen nutzt jetzt die serverseitige Suche von DeepSeek ohne Gebühr pro Suche. Vollständige Versionshinweise: https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5',
    pl_PL:
      'Bramka z hasłem interfejsu WWW jest teraz zawsze włączona na proxy StartOS: dopóki nie uruchomisz akcji Ustaw hasło interfejsu WWW, nikogo nie wpuszcza, a po ustawieniu hasła nic się nie zmienia. Zawiera też DeepSeek Harness 0.2.2-rc.5: lepsza obsługa nieoczekiwanych odpowiedzi modelu, a wyszukiwanie w sieci w modelach DeepSeek korzysta teraz z wyszukiwania po stronie serwera DeepSeek, bez opłaty za pojedyncze wyszukiwanie. Pełne informacje o wydaniu: https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5',
    fr_FR:
      'La barrière par mot de passe de l’interface web est désormais toujours active sur le proxy StartOS : tant que vous n’avez pas lancé Définir le mot de passe de l’interface web, elle n’admet personne, et rien ne change une fois le mot de passe défini. Inclut aussi DeepSeek Harness 0.2.2-rc.5 : meilleure gestion des réponses inattendues du modèle, et la recherche web sur les modèles DeepSeek utilise désormais la recherche côté serveur de DeepSeek, sans frais par recherche. Notes de version complètes: https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
