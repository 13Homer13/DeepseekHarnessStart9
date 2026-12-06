import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.2-rc.5:1',
  releaseNotes: {
    en_US:
      'The web interface now rejects all requests at addresses published by StartOS until you set a password. The password does not protect against access from other services on the same server.',
    es_ES:
      'La interfaz web ahora rechaza todas las solicitudes en las direcciones publicadas por StartOS hasta que establezcas una contraseña. La contraseña no impide el acceso desde otros servicios en el mismo servidor.',
    de_DE:
      'Die Weboberfläche weist jetzt alle Anfragen an von StartOS veröffentlichte Adressen ab, bis du ein Passwort festlegst. Das Passwort schützt nicht vor Zugriffen durch andere Dienste auf demselben Server.',
    pl_PL:
      'Interfejs WWW pod adresami publikowanymi przez StartOS odrzuca teraz wszystkie żądania, dopóki nie ustawisz hasła. Hasło nie chroni przed dostępem z innych usług na tym samym serwerze.',
    fr_FR:
      'L’interface web refuse désormais toutes les requêtes sur les adresses publiées par StartOS tant que vous n’avez pas défini de mot de passe. Ce mot de passe ne protège pas contre les accès depuis d’autres services sur le même serveur.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
