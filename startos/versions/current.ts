import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0-rc.3:0',
  releaseNotes: {
    en_US: `Updates DeepSeek Harness to 0.3.0-rc.3. This version requires StartOS 0.4.3 or later.

- A Session panel showing changes, subagents, and background jobs
- Read and unread status for conversations

[Full upstream release notes](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    es_ES: `Actualiza DeepSeek Harness a 0.3.0-rc.3. Esta versión requiere StartOS 0.4.3 o posterior.

- Un panel de sesión que muestra los cambios, los subagentes y las tareas en segundo plano
- Estado de leído y no leído en las conversaciones

[Notas de la versión completas del proyecto original](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    de_DE: `Aktualisiert DeepSeek Harness auf 0.3.0-rc.3. Diese Version erfordert StartOS 0.4.3 oder neuer.

- Ein Sitzungsbereich mit Änderungen, Subagenten und Hintergrundaufgaben
- Gelesen- und Ungelesen-Status für Unterhaltungen

[Vollständige Versionshinweise des Upstream-Projekts](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    pl_PL: `Aktualizuje DeepSeek Harness do 0.3.0-rc.3. Ta wersja wymaga StartOS 0.4.3 lub nowszego.

- Panel sesji pokazujący zmiany, subagentów i zadania w tle
- Oznaczanie rozmów jako przeczytane lub nieprzeczytane

[Pełne informacje o wydaniach projektu źródłowego](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    fr_FR: `Met à jour DeepSeek Harness vers 0.3.0-rc.3. Cette version nécessite StartOS 0.4.3 ou une version ultérieure.

- Un panneau de session affichant les modifications, les sous-agents et les tâches en arrière-plan
- Un statut lu ou non lu pour les conversations

[Notes de version complètes du projet d’origine](https://github.com/deepseek-ai/deepseek-harness/releases)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
