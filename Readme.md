# LEGAL EMPIRE 6.0

LEGAL EMPIRE er en dansk, browserbaseret juridisk quiz. Spillet viser et fotorealistisk advokatkontor og begrænser hver runde til ét spørgsmål og ét svar.

## Version 6.0

- 40 juridiske spørgsmål fordelt på otte fagområder
- Præcis ét korrekt svar pr. spørgsmål
- 100 XP for korrekte svar; ingen XP-tab ved forkerte svar
- Fem kontorniveauer fra Junioradvokat til Managing Partner
- Automatisk kontorforbedring ved XP-opnåelse
- Gylden lovbog med søgning og relevant kildehenvisning
- Automatisk næste spørgsmål efter korrekt eller forkert svar
- Lokal fremskridtslagring med migration af 5.2-data
- Ingen missionsfaner, dokumentundersøgelser, køb eller flerstegssvar

## Filstruktur

- `index.html` - brugerfladens semantiske HTML
- `styles.css` - layout, fotorealistisk scene og responsivt mobiludseende
- `app.js` - spilmotor, kontorniveauer, lagring og lovbog
- `questions.js` - separat vedligeholdelig spørgsmålsdatabase
- `photos.js` - eksisterende indlejrede fotobilleder
- `tests/core.test.js` - automatiske funktionstests

## Brug

Åbn `index.html` direkte i en moderne browser eller server repository-mappen via en lokal statisk server:

```bash
python3 -m http.server 4173
```

Åbn derefter `http://localhost:4173`.

## Tests

```bash
npm test
npm run check
```

GitHub Actions skal køre begge kommandoer for push og pull requests.

## Data og privatliv

Fremdrift gemmes kun i browserens lokale `localStorage`. Der er ingen server eller central lagring.

## Juridisk kvalitetssikring

Spørgsmålene er fagligt organiseret og indeholder kildehenvisninger, men prototypen skal juridisk kvalitetssikres af Advokatsamfundet eller kontorets fagansvarlige før obligatorisk medarbejderundervisning. Lovtekster og vejledninger skal udarbejdes og opdateres regelmæssigt.
