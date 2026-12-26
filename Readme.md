# LEGAL EMPIRE 6.0

LEGAL EMPIRE er en dansk, browserbaseret juridisk quiz. Spillet viser et fotorealistisk advokatkontor og begrænser hver runde til ét spørgsmål og ét svar.

## Version 6.0

- 40 juridiske spørgsmål fordelt på otte fagområder
- Præcis ét korrekt svar pr. spørgsmål
- Svarmulighederne blandes, så det korrekte svar ikke altid står samme sted
- 100 XP for korrekte svar; ingen XP-tab ved forkerte svar
- Fem XP-niveauer fra Junioradvokat til Managing Partner med hvert sit fotorealistiske kontorbillede
- Automatisk skift til næste kontorfoto, når en XP-grænse for et nyt niveau nås
- Tydelig forfremmelsesmarkering, når en XP-grænse for et nyt niveau nås
- Kontorfotoet og lovbogsfotoet er lokale JPEG-aktiver, der indlæses fra repositoryets relative `assets/`-sti
- Gylden lovbog med søgning og relevant kildehenvisning
- Automatisk næste spørgsmål efter korrekt eller forkert svar
- Lokal fremskridtslagring med migration af 5.2-data
- Ingen missionsfaner, dokumentundersøgelser, køb eller flerstegssvar

## Filstruktur

- `index.html` - brugerfladens semantiske HTML
- `styles.css` - layout, fotorealistisk scene og responsivt mobiludseende
- `app.js` - spilmotor, kontorniveauer, lagring og lovbog
- `questions.js` - separat vedligeholdelig spørgsmålsdatabase
- `photos.js` - relative stier til projektets fotofiler
- `assets/` - kontor-, dokument- og lovbogsfotos
- `assets/offices/` - kontorfotos til niveau 2-5
- `tests/core.test.js` - automatiske funktionstests

## Fotostatus

Git-historikken indeholder ét kontorfoto, et foto af juridiske dokumenter og et foto af den fysiske lovbog. De fire yderligere kontorfotos er lagt i `assets/offices/`. `assets/office-junior.jpg` bruges fortsat til niveau 1; niveauerne 2-5 skifter til hvert sit foto, når spillerens XP når niveaets grænse.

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

Spørgsmålene er fagligt organiseret og indeholder kildehenvisninger. De er gennemgået internt, men lovindhold og præcise henvisninger er ikke verificeret mod gældende primærkilder. Før obligatorisk medarbejderundervisning skal spørgsmålene kvalitetssikres af en dansk advokat eller anden fagansvarlig. PEP-regler, underretningspligt og undtagelser, reelle ejere i trusts samt hvidvasklovens anvendelse på konkrete advokatopgaver kræver særlig kontrol. Lovtekster og vejledninger skal udarbejdes og opdateres regelmæssigt.
