# Rabenbrau – Website

Zwei Marken, zwei Domains, zwei Repositories: Rabenbrau und LUMA nutzen eine abgestimmte Gestaltung und den identischen Markenregler.

- **Live:** Hosting über Cloudflare Pages (`rabenbraeu.pages.dev`) mit den Domains `rabenbrau.ch` und `www.rabenbrau.ch`.
- **GitHub Pages Preview:** Branch `main`, Ordner `/ (root)`; Die Ressourcen verwenden relative Pfade, sodass auch die GitHub-Project-Pages-Vorschau unter `/rabenbrau-website/` korrekt laden kann.
- **Erst zum Go-live:** `CNAME` mit `rabenbrau.ch` anlegen, `noindex,nofollow` entfernen, `robots.txt` auf `User-agent: *\nAllow: /` stellen, die beiden GitHub-Pages-DNS-Varianten kontrollieren, SSL/HTTPS prüfen.
- **Domaintransfer:** Nameserver bei Hostpoint erst nach E-Mail- und DNSSEC-Prüfung aktualisieren. Der vorherige Cloudflare-Account muss nicht verwaltet werden, wenn der Registrar die Nameserver ändern kann und keine Zone Hold vorliegt.
- **Mail:** MX mx.inbox.eu Priorität 10 und bestehendes SPF erhalten, DKIM/DMARC separat kontrollieren; keine Mail-Postfächer werden durch DNS migriert.
- **Kontakt:** Die bisherige `prost@rabenbrau.ch` ist bis zur verbindlichen Übernahme des Postfachs bewusst nicht als neue Firmenadresse eingetragen.
- **Sprache:** Umschaltung DE/EN im Header. Wahl wird lokal gespeichert und beim Markenwechsel als URL-Parameter mitgenommen.
- **Animation:** Animierter Markenregler und Vollbild-Farbwisch beim Wechsel, Rückanimation beim Laden der anderen Domain. Browser können zwischen zwei Ursprüngen einen kurzen Ladewechsel zeigen; kein nativer Same-Origin-View-Transition-Effekt.

Assets der gemeinsamen Brauerei-Betriebsnews stammen von der LUMA-Website und wurden nur als einzelne, passende Bilder übernommen.


## Revision: Sortiment, Geschichte und Logos (14.12.2026)

- **Sortiment definitiv:** Nur **Helles** und **Dunkles**. Keine Produktplatzhalter, keine zusätzliche Lager-Karte.
- **Geschichte DE/EN:** 2004 Gränichen, 2013 Rabenbrau GmbH, 2025 Schliessung, 2026 neue KLG in Aarau Rohr. Die rechtlich eigenständige KLG ist keine formelle gesellschaftsrechtliche Fusion der früheren GmbH.
- **Logos:** Beschnitt im Header und im Markenregler über `object-fit:contain` und Innenabstand korrigiert.
- **Website bleibt Vorschau:** `noindex`, keine `CNAME`-Datei, Nameserver nicht wechseln.
- **Quellen:** https://www.wynentaler-blatt.ch/2026/01/nach-21-jahren-ist-rabenbrau-geschichte.html ; https://www.moneyhouse.ch/en/company/rabenbrau-gmbh-5024491261 ; https://openfirm.ch/de/firma/che427348248-brauereigemeinschaft-rabenbrau-luma-klg/
