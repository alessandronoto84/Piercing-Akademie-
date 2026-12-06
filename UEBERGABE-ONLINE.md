# Übergabe: Die Piercing Akademie online bringen

Stand: 06.12.2026. Für einen neuen Chat auf dem Computer von Alessandro (Claude Code lokal), damit dort die Schritte im Browser und im Terminal erledigt werden können, die aus der Cloud-Sitzung nicht gingen.

## Projekt
- Repository: `alessandronoto84/Piercing-Akademie-` (GitHub), Branch **`claude/piercing-akademie-website-zkgdip`**. Vor dem Arbeiten `git pull`, nur auf diesen Branch pushen, keinen Pull Request.
- Website (de/en/es) im Hauptordner, Fahrschule in `kurs-prototyp/`, Server (Cloudflare Worker) in `server/`.
- Plan und Architektur: `CLOUDFLARE-PLAN.md` (Entscheidung vom 01.11.2026: eigene Lösung auf Cloudflare, weil Login, Bezahlschranke, Stripe-Webhook, Datenbank, E-Mails und privates Kursbuch einen Server brauchen; GitHub Pages allein reicht nicht).
- Parallel arbeitet noch eine andere Claude-Sitzung an der Fahrschule (Videos, Vertonung, `kurs-prototyp/inhalte/*`, `beispiele/*.mp4`). Diese Dateien nicht anfassen, vor jedem Push fetchen.

## Was schon erledigt ist
- Cloudflare-Konto vorhanden, API-Token aktiv (Workers, D1, R2; **keine** Rechte zum Anlegen von Domains).
- D1-Datenbank **`piercing-akademie`** angelegt (ID steht in `server/wrangler.toml`), `schema.sql` eingespielt.
- R2-Bucket **`piercing-akademie-dateien`** mit den Kursbuch-Seiten (`buch/…`).
- Workers-Subdomain: `alessandronoto84.workers.dev`. Ein alter Vorschau-Worker `piercing-akademie-vorschau` existiert.
- GitHub Actions: `.github/workflows/veroeffentlichen.yml` veröffentlicht bei einem Tag `deploy-test-*` (Testmodus auf workers.dev) bzw. `deploy-live-*` (echte Domain). Braucht das Repository-Secret `CLOUDFLARE_API_TOKEN`, das **noch nicht** angelegt ist.
- Stripe: eingeschränkter Testschlüssel funktioniert (Testmodus).
- Resend: Schlüssel funktioniert (nur Senden), Domain dort noch **nicht** angelegt.
- Texte: Hinweis je Paket („Erst üben, dann stechen“), Kursbuch-Bezug auf der Kursübersicht entfernt.

## Domains
- **piercingakademie.de**: am 06.12.2026 gekauft (Anbieter vermutlich United Domains), soll die **Hauptadresse** werden. Die ganze Seite ist darauf ausgelegt (`DOMAIN` in `server/wrangler.toml`, Absender `kurs@piercingakademie.de`, canonical/hreflang).
- **diepiercingakademie.de**: gehört Alessandro, liegt bei United Domains (Nameserver ns.udag.*). Soll auf piercingakademie.de weiterleiten. Vorher fragen, ob darüber schon E-Mails laufen.
- Bewusst **nicht** gekauft: .com, .org, Bindestrich-Varianten. (piercing-akademie.de gehört jemand anderem.)

## Was jetzt zu tun ist (Reihenfolge)
1. **Domains in Cloudflare anlegen** (dash.cloudflare.com → Add a domain → Free): piercingakademie.de und diepiercingakademie.de. Die zwei Cloudflare-Nameserver notieren.
2. **Nameserver bei United Domains** für beide Domains auf die Cloudflare-Nameserver umstellen (Domain → DNS/Nameserver → externe Nameserver). Dauert einige Stunden.
3. **Veröffentlichen im Testmodus**, eine der beiden Varianten:
   - Im Terminal auf dem Computer: `cd server && npm ci && node werkzeuge/oeffentlich.mjs && npx wrangler login && npx wrangler deploy --var DOMAIN:https://piercing-akademie.alessandronoto84.workers.dev` (aus der Cloud scheiterte der Datei-Upload am Netzwerk-Proxy).
   - Oder Cloudflare mit GitHub verbinden: Workers & Pages → Create → Import a repository → `Piercing-Akademie-`, Project name `piercing-akademie`, Branch wie oben, Root directory `server`, Build command `node werkzeuge/oeffentlich.mjs`, Deploy command `npx wrangler deploy --var DOMAIN:https://piercing-akademie.alessandronoto84.workers.dev`.
4. **Worker-Secrets setzen** (`npx wrangler secret put NAME` im Ordner `server`, oder im Dashboard unter Workers → piercing-akademie → Settings → Variables and Secrets):
   - `STRIPE_SECRET_KEY` (zuerst eingeschränkter Testschlüssel `rk_test_…`)
   - `RESEND_API_KEY`
   - `CODE_PFEFFER` (zufälliger langer Text, einmal erzeugen, nie ändern)
   - `STRIPE_WEBHOOK_SECRET` (kommt aus Schritt 5)
   Schlüssel nie in den Chat, nie ins Repository.
5. **Stripe-Webhook** im Testmodus anlegen: Endpunkt `https://piercing-akademie.alessandronoto84.workers.dev/api/stripe-webhook` (Pfad in `server/src/index.js` prüfen), Ereignisse wie im Code verarbeitet (`checkout.session.completed` usw.). Das Signing Secret als `STRIPE_WEBHOOK_SECRET` setzen.
6. **Resend**: Domain piercingakademie.de anlegen, die angezeigten DNS-Einträge in Cloudflare eintragen, verifizieren.
7. **Testkauf** mit Stripe-Testkarte von Anfang bis Ende: Bestellung → Webhook → E-Mail mit Zugang → Login-Code → Fahrschule → Bescheinigung. Server-Tests: `BASIS=<url> node --test test/server.test.mjs`.
8. **Erst wenn die Fahrschule abgenommen ist:** Worker an `piercingakademie.de` hängen (Custom Domain), Weiterleitung diepiercingakademie.de → piercingakademie.de, `deploy` ohne `--var DOMAIN`, Stripe auf Live-Schlüssel und Live-Webhook umstellen, Auftragsverarbeitungsverträge (Cloudflare, Resend) abschließen, Impressum/Datenschutz/AGB final prüfen.

## Regeln
- Nutzer schreibt Deutsch; einfach und klar antworten.
- Commit-Trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Keine Modell-IDs in Commits.
- Kursbuch-Seiten (`kurs-prototyp/buch/`) nie ins Git; Kursbuch nur im privaten R2-Speicher.
- Private Daten des Nutzers nicht an fremde Dienste senden.
- Vor dem Live-Schalten und vor echten Zahlungen den Nutzer ausdrücklich fragen.
