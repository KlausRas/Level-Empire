# LEGAL EMPIRE

## The Money Laundering Files

LEGAL EMPIRE er en dansk, browserbaseret advokatsimulator, der kombinerer otte juridiske missioner, klientsamtaler, dokumentundersøgelser, undervisning i hvidvaskret og advokatetik.

## Version 5.2

- Otte selvstændige missioner i valgfri rækkefølge
- Fotorealistiske kontormiljøer og bevaret gylden lovbog
- Klientsamtaler opdelt i fakta, dokumentation og risikohåndtering
- Klienttillid, risikoforståelse og samtaletidslinje
- Aktive dokumentvisninger med metadata og registrerede oplysninger
- Krydskontrol mellem bilag og centrale forhold
- Flerdimensional missionsbedømmelse
- Lovbogssøgning, kilde- og versionsoplysninger samt træningsquizzer
- Kontorets interne procedurer gemt lokalt
- XP, karriere, honorarer, omdømme og kontorkøb
- Lokal lagring med migrations- og valideringslogik

## Filstruktur

- `index.html` - brugerfladens semantiske HTML
- `styles.css` - layout, responsivt design og animationer
- `app.js` - missionsdata, spilmotor, bedømmelse og lovbog
- `photos.js` - de eksisterende indlejrede fotobilleder
- `tests/core.test.js` - automatiske funktionstests

## Brug

Åbn `index.html` direkte i en moderne browser eller servere repository-mappen via en lokal statisk server.

```bash
python3 -m http.server 4173
```

Åbn derefter `http://localhost:4173`.

## Tests

```bash
npm test
npm run check
```

GitHub Actions runs both commands on every push and pull request.

## Data og privatliv

Fremdrift gemmes kun i browserens lokale `localStorage`. Intern proceduretekst sendes ikke til en server og bør kun bruges som udgangspunkt for godkendt kontormateriale.

## Juridisk status

Prototypen er fiktiv undervisning og skal ikke bruges som juridisk rådgivning eller som alene grundlag for interne procedurer. Lovtekster, AER og kontorregler skal kvalitetssikres og opdateres regelmæssigt før obligatorisk medarbejderundervisning.
