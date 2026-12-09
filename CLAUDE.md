# Aumyr – modulo Foundry VTT

Modulo `aumyr` per Foundry VTT 14+: l'ambientazione [aumyr.world](https://www.aumyr.world) in IT/EN/FR,
indipendente dal sistema di gioco (oggetti e PNG solo per dnd5e).

I contenuti **non si scrivono in Foundry**: i diari si generano dal Markdown del sito
`../aumyr-rpg-setting/docs` (repo `bertolinimarco/aumyr-rpg-setting`, VuePress, IT in radice, `en/`, `fr/`).
Nello stesso repo, in `../aumyr-rpg-setting/atlas`, c'è l'atlante interattivo (atlas.aumyr.world): coordinate dei luoghi in `atlas/src/places.yml` (mappa 4800×3200, la stessa del mondo IT).

## Comandi

- Node 24 (`.nvmrc`). `npm ci` per installare.
- `npm run check`: genera tutto senza LevelDB, segnala lingue non allineate, link rotti, ID nuovi non committati; esce con 1 se ci sono avvisi. Report in `build/report.json`.
- `npm run build`: genera `packs/` (LevelDB), `assets/site/` (immagini webp dal sito), `dist/` (modulo installabile) e aggiorna `content/ids.json`. **Va lanciato con l'app Foundry chiusa** (non basta chiudere il mondo): il server tiene aperti i LevelDB e dopo un build continua a leggere i file vecchi finché non viene riavviato.
- `npm run pull [-- <compendio>]`: riporta in `src/` le modifiche fatte in Foundry a `aumyr-maps-it`, `aumyr-items-it`, `aumyr-npcs-it`.
- `npm run compare`: confronta il lore generato con i compendi v1 (`src/legacy`).
- `npm run build:legacy`: ultima release del vecchio pacchetto `foundryvtt-aumyr-it` (vedi `legacy/README.md`).
- Sviluppo: `~/Documents/FoundryVTT/Data/modules/aumyr` è un symlink a `dist/`. Modifiche a `scripts/`, `styles/`, `templates/` si vedono ricaricando la pagina; a manifest o compendi serve chiudere e rilanciare il mondo.

## Struttura

- `src/module.json`: manifest sorgente. Il build aggiunge i compendi per lingua, versione (da `package.json`) e URL di release in `dist/module.json`.
- **`module.json` nella radice è il manifest del vecchio pacchetto `foundryvtt-aumyr-it`**: le vecchie installazioni cercano aggiornamenti lì. Non trasformarlo nel manifest di `aumyr`.
- `content/structure.yml`: quali file del sito diventano diari e come si dividono in pagine/categorie.
- `content/ids.json`: ID stabili dei documenti (chiave strutturale → ID). **Si committa sempre**: un ID che cambia rompe note, link e documenti già importati dagli utenti.
- `content/legacy.yml`: rinomine e reindirizzamenti rispetto alla v1.
- `content/scenes.yml`: nomi e immagini di sfondo delle scene per lingua.
- `content/system.yml`: compendi dnd5e per lingua. Statistiche da `src/dnd5e`, **nome e descrizione dal sito** (almanacco: items, backgrounds, creatures, characters; un documento si abbina al titolo italiano con lo stesso nome). Nomi delle cartelle per lingua.
- Carte pescate da un mazzo Aumyr (`scripts/cards.js`, hook `passCards`): in chat immagine e nome per tutti, testo ed effetti sussurrati al GM.
- `content/cards.yml`: mazzi di carte (documenti Cards, qualsiasi sistema) generati dal sito, per ora **Le Figure** (`almanac/figures.md`): ogni `### NN - Nome` è una carta, l'immagine subito prima del titolo è la faccia.
- `src/scenes`, `src/dnd5e/{items,npcs}`: dati esportati da Foundry (si modificano in Foundry + `npm run pull`).
- `tools/build/`: generatore (`parse` → `render` → `ids` → `scenes` → `dist`).
- `scripts/` (pannello, finestra di benvenuto, import, foglio diario), `styles/aumyr.css`, `templates/`, `lang/`.
- Finestra di benvenuto (`scripts/welcome.js`): si apre una volta per mondo al GM se non ci sono contenuti Aumyr importati; setting di mondo `aumyr.welcomeDone`. Si riapre con `game.modules.get("aumyr").api.openWelcome()`.

## Flussi di lavoro

### Testi dell'ambientazione (il caso normale)
1. Modifica il Markdown nel repo del sito, in qualunque lingua; push (Netlify aggiorna il sito).
2. `npm run check` nel modulo.
3. Se ci sono luoghi o sezioni nuove: `npm run build` e **committa `content/ids.json`**.
4. Release (sotto).

Regole:
- Un luogo = un `### Titolo` sotto una sezione `## Categoria`; deve stare nella stessa posizione in tutte le lingue. Una lingua senza traduzione usa l'italiano per quelle pagine (il check lo segnala).
- `###` senza testo proprio prima dei `####` (es. "Distretti") viene fuso nella pagina precedente.
- Dopo `#` serve uno spazio normale (non uno spazio non separabile: non sarebbe un titolo).
- Un nuovo file del sito si aggiunge in `content/structure.yml`.
- Rinominare un luogo cambia il suo ID: se note o link lo usano, aggiungi una riga a `content/legacy.yml`.
- Ancore nei link: `{#ancora}` esplicite sono supportate se servono.
- L'allineamento tra lingue è per posizione: nelle liste (es. oggetti dell'almanacco) l'ordine delle voci deve essere lo stesso in tutte le lingue.
- Un'immagine subito prima di un titolo, con alt uguale al titolo (`![Avonder](…)` + `### Avonder`), appartiene a quella sezione.

### Mappe, note, oggetti, PNG
1. In Foundry sblocca il compendio IT (`aumyr-maps-it`, `aumyr-items-it`, `aumyr-npcs-it`) e modifica statistiche, attività, immagini, posizioni delle note.
2. Chiudi il mondo, `npm run pull`, controlla `git diff`, committa.
Si modifica solo la versione IT: EN/FR si rigenerano da quella. Nomi e descrizioni di oggetti e PNG invece si cambiano **nel sito** (almanacco), non in Foundry: il build li sovrascrive.
Oggetti e personaggi nuovi:
1. Prima la voce nel sito (almanacco: `items.md`, `characters.md`, `creatures.md`, `backgrounds.md`).
2. La scheda si crea **da sola**: il build genera una scheda descrittiva per ogni voce dell'almanacco che non ne ha una (`stubs` in `content/system.yml`): oggetto "tesoro" o PNG GS 0, nome e descrizione dal sito nelle tre lingue, immagine dalla figura della voce, ID in `content/ids.json` (da committare). Per escludere una voce: `skip`.
3. La scheda nasce **solo descrittiva**: nessuna Activity, nessun effetto. Le meccaniche 5e si aggiungono dopo, in Foundry nel compendio IT, poi `npm run pull`: da quel momento la scheda esiste in `src/dnd5e` e il build la conserva (solo contenuti SRD, vedi `docs/proposta-meccaniche-5e.md`).
Il sito decide solo nome e descrizione: le meccaniche definite in Foundry non vengono mai toccate dal build.
La mappa del mondo IT è in `assets/maps/world-map-it-full.webp` (le note sono posizionate su quella); le altre immagini arrivano dal sito.

### Nuova lingua
1. Aggiungi la lingua al sito (`docs/<lang>/`).
2. Aggiungila in `LANGUAGES` (`tools/build/config.mjs` e `scripts/settings.js`), crea `lang/<lang>.json` (stringhe di pannello e compendi) e i nomi in `content/scenes.yml`.
3. `npm run check`, poi release. I compendi nel manifest si generano da soli.

### Release
1. `npm version patch|minor|major` (commit `chore: release vX.Y.Z` + tag), poi `git push --follow-tags`.
2. La GitHub Action `release.yml` scarica il sito (ultimo commit di `master`), ripete il check, builda, crea la release GitHub (`module.json` + `aumyr.zip`, con nelle note il commit del sito usato) e pubblica su foundryvtt.com con il secret `FOUNDRY_RELEASE_TOKEN`.
3. Gli utenti aggiornano da Foundry; chi ha importato i contenuti li aggiorna con **Importa** nel pannello Aumyr (sostituisce i documenti mantenendo ID e permessi).

## Convenzioni

- Commit: conventional commit in inglese, una riga, minuscolo; direttamente su `main` (niente branch).
- Codice e commenti in inglese; testi utente tradotti in `lang/*.json`.
- Asul solo per i titoli dentro le pagine dei diari, mai per l'interfaccia di Foundry.
- Verificare in Foundry (porta 30000, utente GM "Claude" senza password nei mondi di test) e lasciare i mondi come li si è trovati.
