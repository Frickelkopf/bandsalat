# Bandsalat

Ein Musik-Spiel für den Tisch: Song hören, in den eigenen Zeitstrahl legen, aufdecken. Oder als Bingo: alle hören zusammen und tippen auf dem eigenen Handy, wann der Song erschienen ist.

Auf dem iPad oder iPhone: Seite in Safari öffnen, auf „Teilen“ tippen, dann „Zum Home-Bildschirm“.

Die 30-Sekunden-Hörproben kommen beim Spielen direkt von Deezer und iTunes. Im Repo liegt keine Musik.

Beim Bingo sprechen iPad und Handys über zwei kostenlose öffentliche MQTT-Dienste (EMQX und HiveMQ). Namen und Antworten gehen verschlüsselt darüber, der Schlüssel wird aus dem Raumcode abgeleitet. Die Handy-Seite ist `mit.html`.

QR-Codes: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) von Kazuhiko Arase, MIT-Lizenz.
