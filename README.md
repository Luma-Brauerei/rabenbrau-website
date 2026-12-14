# Rabenbräu – neue Website (Vorschau)

Zwei Marken, zwei Domains, zwei Repositories: Rabenbräu und LUMA nutzen eine abgestimmte Gestaltung und den identischen Markenregler.

- **Noch nicht live:** `noindex,nofollow`, `robots.txt: Disallow: /`, keine `CNAME`-Datei.
- **GitHub Pages Preview:** Branch `main`, Ordner `/ (root)`; Die Ressourcen verwenden relative Pfade, sodass auch die GitHub-Project-Pages-Vorschau unter `/rabenbrau-website/` korrekt laden kann.
- **Erst zum Go-live:** `CNAME` mit `rabenbrau.ch` anlegen, `noindex,nofollow` entfernen, `robots.txt` auf `User-agent: *\nAllow: /` stellen, die beiden GitHub-Pages-DNS-Varianten kontrollieren, SSL/HTTPS prüfen.
- **Domaintransfer:** Nameserver bei Hostpoint erst nach E-Mail- und DNSSEC-Prüfung aktualisieren. Der vorherige Cloudflare-Account muss nicht verwaltet werden, wenn der Registrar die Nameserver ändern kann und keine Zone Hold vorliegt.
- **Mail:** MX mx.inbox.eu Priorität 10 und bestehendes SPF erhalten, DKIM/DMARC separat kontrollieren; keine Mail-Postfächer werden durch DNS migriert.
- **Kontakt:** Die bisherige `prost@rabenbrau.ch` ist bis zur verbindlichen Übernahme des Postfachs bewusst nicht als neue Firmenadresse eingetragen.
- **Sprache:** Umschaltung DE/EN im Header. Wahl wird lokal gespeichert und beim Markenwechsel als URL-Parameter mitgenommen.
- **Animation:** Animierter Markenregler und Vollbild-Farbwisch beim Wechsel, Rückanimation beim Laden der anderen Domain. Browser können zwischen zwei Ursprüngen einen kurzen Ladewechsel zeigen; kein nativer Same-Origin-View-Transition-Effekt.

Assets der gemeinsamen Brauerei-Betriebsnews stammen von der LUMA-Website und wurden nur als einzelne, passende Bilder übernommen.
