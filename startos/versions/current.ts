import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0-rc.3:1',
  releaseNotes: {
    en_US: `Adds support for StartOS shared volumes. You can now use folders from the server's storage, attached drives, and network shares as DeepSeek Harness workspaces, with read-only or read/write access as granted in StartOS.

[Full upstream release notes](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    es_ES: `Agrega soporte para volúmenes compartidos de StartOS. Ahora puedes usar carpetas del almacenamiento del servidor, unidades conectadas y recursos de red como espacios de trabajo de DeepSeek Harness, con acceso de solo lectura o lectura/escritura según se otorgue en StartOS.

[Notas de la versión completas del proyecto original](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    de_DE: `Fügt Unterstützung für gemeinsame StartOS-Volumes hinzu. Sie können jetzt Ordner vom Serverspeicher, angeschlossenen Laufwerken und Netzwerkfreigaben als Arbeitsbereiche für DeepSeek Harness verwenden, mit Lese- oder Lese-/Schreibzugriff wie in StartOS gewährt.

[Vollständige Versionshinweise des Upstream-Projekts](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    pl_PL: `Dodaje obsługę współdzielonych woluminów StartOS. Możesz teraz używać folderów z pamięci serwera, podłączonych dysków i zasobów sieciowych jako przestrzeni roboczych DeepSeek Harness, z dostępem tylko do odczytu lub odczytu/zapisu zgodnie z przyznanymi uprawnieniami w StartOS.

[Pełne informacje o wydaniach projektu źródłowego](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    fr_FR: `Ajoute la prise en charge des volumes partagés StartOS. Vous pouvez maintenant utiliser des dossiers du stockage du serveur, des lecteurs connectés et des partages réseau comme espaces de travail DeepSeek Harness, avec un accès en lecture seule ou en lecture/écriture selon les autorisations accordées dans StartOS.

[Notes de version complètes du projet d'origine](https://github.com/deepseek-ai/deepseek-harness/releases)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
