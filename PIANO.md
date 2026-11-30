# Piano di lavoro: Aumyr per Foundry VTT 14

## Decisioni prese

| Tema | Decisione |
|---|---|
| ID del modulo | **`aumyr`** (deciso il 30/11/2026). La v2 rompe già la compatibilità con la v1 (solo Foundry 14, compendi ristrutturati), quindi conviene un ID pulito adatto a un modulo multilingua. Va registrato come nuovo pacchetto su foundryvtt.com. Sul vecchio `foundryvtt-aumyr-it` va pubblicata un'ultima versione 1.x che rimanda al nuovo modulo. |
| Fonte dei testi | Il repo del sito `aumyr-rpg-setting` (VuePress), che contiene IT, EN e FR. **Il modulo si genera da lì.** Niente più copia-incolla nell'editor di Foundry. |
| Supporto v13 | No. Minimo `14`. L'attuale `1.0.0a` resta disponibile per chi è su v13. |
| Lingua | Si sceglie da un **pannello di controllo del modulo**, separato dalla lingua di Foundry: per esempio interfaccia in inglese e contenuti in italiano. |
| Formato | **Si scrive in Markdown e Foundry riceve HTML**, con uno stile grafico dedicato. Dettagli nella sezione 3. |

## Stato (30/11/2026)

**Fasi 0–2 fatte**
- Node 24 (`.nvmrc`), `@foundryvtt/foundryvtt-cli`, `.gitignore`.
- I LevelDB sono fuori da git: si generano con `npm run build`.
- `src/legacy/`: compendi v1 estratti in JSON, con i path delle immagini corretti.
- Generatore `tools/build/` con la configurazione in `content/structure.yml`:
  - il Markdown del sito diventa **21 diari con 225 pagine** e **categorie** (Capitali, Città…), per lingua: `aumyr-lore-it/en/fr`;
  - i link del sito diventano `@UUID` con ancora;
  - le 52 immagini sono convertite in webp.
- ID stabili in `content/ids.json`:
  - ogni luogo, che nella v1 era un diario a sé, ora è una pagina e **mantiene il suo ID v1**;
  - `npm run compare` mostra 220 voci v1 su 223 ritrovate con lo stesso ID (212 con testo uguale per almeno il 90%) e 3 reindirizzate (Osservatori, `content/legacy.yml`).

**Verificato in Foundry 14.371** (mondo `test-aumyr`, dnd5e 6.1.2, utente Claude)
- 6 compendi caricati nella cartella "Aumyr", 0 documenti non validi.
- Ogni lingua ha 21 diari, 225 pagine e 94 categorie.
- 0 link rotti e 0 immagini mancanti.
- I link con ancora funzionano: "0 EC" apre la Cronologia proprio a quella voce.
- Nessun errore in console.

**Fase 3 fatta**
- Oggetti e PNG migrati in Foundry a dnd5e 6.1.2, con le Activities: sorgente in `src/dnd5e/`.
- Scene migrate a v14 (Levels): sorgente in `src/scenes/`, configurazione in `content/scenes.yml`.
- Il build genera `aumyr-maps-it/en/fr`:
  - mappa EN anche per FR, dato che non esiste una mappa francese;
  - nomi tradotti e miniature generate;
  - 178 note su 178 ricollegate a diario e pagina della stessa lingua.
- Verificato in Foundry:
  - 8 compendi caricati, 0 documenti non validi, schede di oggetti e PNG senza errori;
  - importando diari e scena con ID mantenuti, tutte le 178 note aprono la pagina giusta.

  Poi ho eliminato dal mondo quello che avevo importato per il test.
- Ho eliminato 37 immagini v1 non più usate (circa 20 MB): le immagini arrivano dal sito al momento del build. Restano nel repo solo `assets/maps/world-map-it-full.webp` e `assets/npcs/altus.webp`.

**Correzioni fatte nel repo del sito** (non committate)
- `Silversone` corretto in `Silverstone` (IT/EN/FR).
- `Il Circlo` corretto in `Il Circolo`.
- 6 titoli usavano uno spazio non separabile dopo `#`: sul sito non venivano mostrati come titoli.

**Fase 4 fatta**
- Le traduzioni si allineano pagina per pagina, gruppo per gruppo (`alignPages`). Una sezione mancante fa usare l'italiano solo per le sue pagine, non per tutto il file. Le sezioni senza testo proprio, come "Distretti", non contano.
- `npm run check`: costruisce senza LevelDB, elenca le pagine non tradotte ed esce con errore se ci sono avvisi (utile in CI). Il dettaglio finisce in `build/report.json`.
- Correzioni nel repo del sito:
  - FR: `Gherzul` e `Deadmor` erano al livello di titolo sbagliato;
  - FR: mancava il titolo della foresta di Jhert, aggiunto come **Flamewoods**, il nome della mappa EN che vedono anche i giocatori FR;
  - 18 link alla cronologia avevano le ancore sbagliate (`-ce` e `-ec` invertiti) o puntavano ad anni che non esistono nella cronologia EN.
- **Risultato: IT, EN e FR tradotti al 100% (225 pagine su 225), 0 avvisi.** Non sono servite ancore `{#id}`.
- Non ancora fatto: oggetti e PNG (`src/dnd5e`) esistono solo in italiano. Tradurli richiede un sistema dedicato: un file per lingua, con nome e descrizione per ID. Rimandato alla fase 8, insieme ai contenuti dell'almanacco.
- I LevelDB in `packs/` vanno rigenerati con `npm run build` a mondo Foundry chiuso.

**Fase 5 fatta**
- `scripts/`: `settings.js`, `panel.js` (ApplicationV2), `importer.js`, `sheet.js`, `main.js`. Template in `templates/panel.hbs`, stile in `styles/aumyr.css`.
- **Pannello Aumyr**: si apre da *Impostazioni → Pannello Aumyr* oppure dal pulsante in fondo alla barra dei compendi.
  - Lingua dei contenuti, indipendente dall'interfaccia. Il default è la lingua del GM al primo avvio.
  - Opzione "mostra solo questa lingua", che nasconde i compendi delle altre lingue.
  - Import di diari, mappe, oggetti e PNG nella cartella "Aumyr" mantenendo gli ID.
  - Tabella dei contenuti già presenti nel mondo, con il pulsante "Converti in…". Il cambio lingua è un re-import che sostituisce i documenti, conserva i permessi e lascia valide le note.
- **Foglio diario `AumyrJournalSheet`**, assegnato in automatico ai diari generati:
  - Asul solo per i titoli nel testo delle pagine, mai per l'interfaccia di Foundry;
  - colore del brand e banner di regione flottante a destra;
  - stile per i blocchi `::: warning` e `::: details`.
- Categoria **Panoramica / Overview / Aperçu** in testa: Foundry metteva in fondo le pagine senza categoria.
- API: `game.modules.get("foundryvtt-aumyr-it").api` espone `openPanel()`, `importContent(kinds, lang)` e `switchLanguage(lang)`.
- Verificato in Foundry: import IT (57 documenti, 178 note su 178), conversione in EN (nomi, categorie, cartelle e mappa EN, nessun duplicato), visibilità per lingua e stile. Poi ho eliminato dal mondo quello che avevo importato.
- Nota per la fase 8: `en/almanac/backgrounds.md` ha i titoli dei background ancora in italiano.
- All'import, i link tra diari vengono riscritti per puntare alle copie nel mondo invece che ai compendi.
- Verificato dopo il cambio ID in `aumyr`: 8 compendi caricati, categoria Panoramica in testa, 178 note su 178, 87 link tutti verso il mondo e nessun link rotto.

**Fase 6 fatta**
- `relationships.systems` vuoto: il modulo si attiva con qualsiasi sistema. Restano legati a dnd5e solo `aumyr-items` e `aumyr-npcs`, tramite il loro campo `system`, e Foundry li carica solo nei mondi dnd5e.
- Rimossi `systemId: dnd5e` e `systemVersion` dalle scene in `src/scenes`.
- Verificato in `test-becmi` (fantastic-depths 1.5.5):
  - si caricano solo i 6 compendi di diari e mappe;
  - nel pannello Oggetti e Personaggi risultano "non disponibili";
  - l'import IT crea 26 documenti, con 178 note su 178, 29 link e nessuno rotto;
  - oggetti e attori del mondo restano intatti.

  Poi ho ripristinato il mondo com'era: contenuti eliminati e modulo disattivato.
- Nota: attivando il modulo, Foundry crea nel mondo la cartella compendi "Aumyr" (da `packFolders`). È il comportamento previsto.

**Fase 7 fatta** (codice pronto e verificato in locale; la prima release si fa con i passi elencati sotto)
- `src/module.json` è il manifest sorgente. Il build genera `dist/`, il modulo installabile: `module.json` con versione da `package.json`, compendi per lingua generati, URL `releases/latest` e zip della versione, più i link a scripts, styles, templates, lang, assets e packs. In Foundry `Data/modules/aumyr` punta a `dist/`.
- Il `module.json` nella radice è il manifest legacy di `foundryvtt-aumyr-it` 1.1.0: le vecchie installazioni cercano aggiornamenti lì.
  - La 1.1.0 contiene i contenuti v1 (`src/legacy`, `legacy/assets`) più un avviso al GM, `legacy/notice.js`.
  - Verificato in Foundry: l'avviso compare e i compendi v1 si caricano.
- `npm run check` esce con errore se ci sono ID nuovi non committati.
- `npm run pull`: provato su oggetti e PNG (nessuna differenza) e sulle scene. Ora `src/scenes` ha le note già in formato v2, con le stesse 178 note generate.
- GitHub Actions:
  - `check.yml` a ogni push;
  - `release.yml` sul tag `v*`: check, build, controllo `ids.json`, zip, release con note (traduzioni e commit del sito), pubblicazione su foundryvtt.com;
  - `release-legacy.yml` sul tag `legacy-v*`: release non marcata come latest.
- `.npmrc`: `npm version` crea commit `chore: release vX.Y.Z`.
- `CLAUDE.md` con i flussi di lavoro e README aggiornato.

**Prima release pubblicata (30/11/2026)**
- GitHub: `v2.0.0` (latest, `aumyr.zip` 31 MB) e `legacy-v1.1.0` (`foundryvtt-aumyr-it.zip` 22 MB). Le Action Check, Release e Release legacy sono verdi.
- foundryvtt.com:
  - `foundryvtt-aumyr-it` mostra la versione 1.1.0;
  - `aumyr` ha la versione 2.0.0 registrata, ma la pagina pubblica è ancora in attesa di approvazione.
- Da qui non ci sono credenziali GitHub: i push vanno fatti dal terminale dell'utente.

**Passi seguiti per la prima release**
1. Secret GitHub `FOUNDRY_RELEASE_TOKEN` e `FOUNDRY_LEGACY_RELEASE_TOKEN`.
2. Push del repo del sito: la Action legge il sito da GitHub, e senza le correzioni locali il check fallirebbe.
3. Push del modulo, `main`.
4. Tag `legacy-v1.1.0`: il `module.json` nella radice punta già al suo zip.
5. Tag `v2.0.0`. La versione è già 2.0.0, quindi niente `npm version` per la prima release.

**Fase 8 (in corso)**
- Almanacco nei diari, cartella "Almanacco": personaggi, creature, oggetti, background (`split: true`, una pagina per background), idee per avventure, Figure, più "Benvenuti su Aumyr". In tutto 28 diari e 459 pagine, IT, EN e FR al 100%.
- Oggetti e PNG per lingua (`aumyr-items-*`, `aumyr-npcs-*`, configurati in `content/system.yml`): statistiche da `src/dnd5e`, nome e descrizione dall'almanacco del sito. Tradotti al 100%. Le azioni dei PNG restano in inglese, come nell'SRD.
- Pannello: il cambio lingua converte anche oggetti e PNG importati.
- Correzioni nel sito:
  - date EN da "EC" a "CE";
  - nomi dei background EN presi dalla società EN;
  - "La Tomba Perduta" e "Ladri nel buio" IT, e "Religion" FR, al livello di titolo giusto;
  - "Cubo delle Ere" e "Seme del Mondo" IT: ripristinata la frase della v1 accanto all'avviso "voce non completa".
- Verificato in Foundry (EN): 12 compendi, 0 non validi, 64 documenti importati, schede senza errori, 88 link e nessuno rotto.
- **Finestra di benvenuto** al primo avvio, una volta per mondo, solo al GM e solo se non ci sono contenuti Aumyr: cover, due righe di testo, lingua dei contenuti, "Importa Aumyr nel mondo" (tutto ciò che è disponibile per il sistema del mondo), "Non mostrare più", link al pannello. Verificata in Foundry: non si apre se ci sono già contenuti, si apre a mano, e chiudendola il mondo resta intatto.
- **Schede descrittive automatiche**: per ogni voce dell'almanacco senza scheda il build crea un oggetto o un PNG solo descrittivo, nelle tre lingue e con immagine. Oggi sono 35 personaggi (Personaggi famosi e Figure storiche).
- **Mazzo "Le Figure"** (`aumyr-cards-*`, `content/cards.yml`): 100 carte per lingua con faccia, testo ed effetti, importabile dal pannello e funzionante con qualsiasi sistema.
- Correzioni: immagini dell'almanacco assegnate alla sezione giusta (stavano prima del titolo); ordine degli oggetti EN; testo EN dei background (dalla pagina Society EN); Figura 32 in IT e FR puntava all'immagine 12; immagini del sito in sottocartelle (`assets/site/figures/…`); etichette "5e" al posto di "D&D 5e".
- Lezione: il build va fatto con l'app Foundry chiusa. Un rebuild a server acceso ha corrotto i compendi, che Foundry ha "riparato" svuotandoli; si rigenerano da zero.
- Verificato in Foundry: 15 compendi, 0 non validi; import di mazzo, oggetti e 39 PNG senza errori; mondo dell'utente ripristinato identico.
- **Pesca dal mazzo**: in chat immagine grande e nome per tutti, descrizione ed effetti sussurrati al GM (come consiglia il sito). Verificato in Foundry.
- **Vecchio pacchetto 1.1.1**: testo "Aumyr ora si chiama semplicemente Aumyr" invece di "sostituito da".
- **Meccaniche 5e applicate** (SRD 5.2 + talenti d'origine di Aumyr), testi EN/FR in `content/rules/`; 228 schede verificate.
- Adventure per lingua: non la faccio. Il pannello offre già l'import in un clic, mantenendo ID e note, ed è più flessibile (scelta della lingua e di cosa importare).
- Da segnalare: nella cronologia FR i titoli usano "CE" mentre il testo usa "EC".

## 1. Situazione attuale

**Il modulo**

| Compendio | Contenuto | Formato |
|---|---|---|
| `aumyr-world` | 223 voci di diario in 117 cartelle | core 12.328, dnd5e 3.2.1 |
| `aumyr-maps` | 5 scene ("Mondo" ha 178 note che puntano ai diari) | core 12.331 |
| `aumyr-items` | 32 oggetti (10 background, specie Nativo, oggetti magici) | dnd5e 3.2.1 |
| `aumyr-npcs` | 4 PNG con 61 oggetti incorporati | dnd5e 3.2.1 |

**Problemi del modulo**

- Tutti i compendi sono legati a dnd5e, anche quelli di lore.
- 180 pagine sono di tipo `map`, che esiste solo in dnd5e.
- 17 immagini puntano a `modules/aumyr-it/` invece che a `modules/foundryvtt-aumyr-it/`.
- I dati sono ancora in formato v12, mentre v14 ha introdotto i *Levels* nelle scene.
- Il link di download punta a `master.zip`, ma il branch è `main`.
- I compendi sono database LevelDB binari committati nel repo.
- Node locale è v16, mentre servono Node 20 o più.

**Il sito** (`aumyr-rpg-setting/docs`)

- Circa 1,5 MB di Markdown: `geography/` (17 regioni), `society`, `dieties`, `multiverse`, `chronology` e `almanac/` (figure, personaggi, oggetti, background, avventure, creature).
- Ci sono tre lingue: IT nella radice, poi `en/` e `fr/`. La struttura dei titoli è quasi identica tra le lingue: su 27 file, solo 3 hanno conteggi diversi (`jhert` FR, `adventures` IT/EN, `geography/README` FR).
- **I diari del modulo sono già una divisione meccanica dei titoli del sito**:
  - il titolo `#` della regione diventa una cartella;
  - i `##` (Capitali, Città, Foreste…) diventano sottocartelle;
  - ogni `###` (Veloras, Feldris…) diventa una voce di diario.

  Il testo di Veloras nel compendio è identico a `geography/merosh.md`.
- Sintassi usata: `::: details` (300 volte), `::: warning` (24), un po' di HTML inline, link interni a `../chronology/#…`, immagini da `/images/…` (142 MB in PNG e JPG).
- Il modulo oggi copre solo geografia, divinità e luoghi. **Società, cronologia e almanacco non ci sono ancora**, e si aggiungono quasi gratis.

## 2. Architettura proposta

```
aumyr-rpg-setting/docs/**.md   ← fonte di verità (sito + modulo), IT/EN/FR
        │
        ▼  npm run build  (in foundryvtt-aumyr-setting)
  tools/build/
    parse.mjs     Markdown → albero (file → ## → ###), allineato tra lingue
    ids.mjs       ID stabili: ids.json (mappa chiave → _id, generata una volta
                  dai compendi attuali per non rompere i link esistenti)
    render.mjs    Markdown → HTML Foundry: ::: details/warning → blocchi stilizzati,
                  link interni → @UUID, immagini → path del modulo
    assets.mjs    PNG/JPG del sito → webp ottimizzati (sharp), solo quelli usati
    pack.mjs      JSON → LevelDB con @foundryvtt/foundryvtt-cli
        │
        ▼
  packs/aumyr-lore-it  aumyr-lore-en  aumyr-lore-fr      (JournalEntry, agnostici)
  packs/aumyr-maps-it  aumyr-maps-en  aumyr-maps-fr      (Scene, stessi ID, note → lore della lingua)
  packs/aumyr-dnd5e-items  aumyr-dnd5e-npcs              (system: dnd5e, solo nei mondi 5e)
  packs/aumyr-adventure-it/en/fr                         (Adventure: import in un clic)
```

**Cosa resta nel repo del modulo**

- `src/scenes/*.json`: posizioni delle note e configurazione delle scene, che non stanno nel sito.
- `src/dnd5e/`: statistiche di oggetti e PNG, cioè le meccaniche, che non stanno nel sito.
- `assets/` curati a mano, solo dove servono versioni dedicate a Foundry (per esempio le mappe in alta risoluzione per le scene).
- `scripts/`, `styles/`, `lang/`: il codice del modulo.

**Allineamento tra lingue e ID stabili**

- Ogni voce ha una chiave strutturale, per esempio `geography/merosh#capitali/veloras`.
- Se un titolo tradotto non si allinea, si aggiunge un'ancora esplicita nel Markdown del sito: `### Veloras {#veloras}`. VuePress la supporta, quindi il sito non cambia.
- `npm run check` segnala:
  - voci mancanti in una lingua (il build usa l'italiano come ripiego e lo marca);
  - titoli non allineati;
  - link rotti;
  - immagini mancanti.

**Indipendenza da dnd5e**

- Si toglie `relationships.systems`.
- `system: "dnd5e"` resta solo sui compendi di oggetti e PNG.
- Diari, scene e Adventure (lore) funzionano con qualsiasi sistema, compresi i tuoi `fantastic-depths` e `dcc`.
- Statistiche per altri sistemi solo se qualcuno le chiede. Ogni sistema è un compendio da mantenere.

## 3. Markdown o HTML? Entrambi, e la grafica si può personalizzare

Foundry mostra sempre HTML. La domanda vera è in che formato *scrivi*, e la risposta è Markdown, perché ce l'hai già.

La grafica si personalizza esattamente come fanno dnd5e e i moduli ufficiali (PHB, Monster Manual):

- **Foglio diario dedicato.** Il modulo registra `AumyrJournalSheet`, una sottoclasse di `JournalEntrySheet` (ApplicationV2). Ogni diario generato riceve `flags.core.sheetClass` e si apre con quel foglio. Funziona con qualsiasi sistema.
- **CSS del modulo** (`styles/aumyr.css`), limitato al foglio dedicato:
  - il font del sito (Asul, già nel repo del sito);
  - sfondo pergamena e capilettera;
  - banner della regione in testata;
  - titoli e colori del brand.
- **Blocchi Markdown trasformati in componenti:**
  - `::: details` diventa un riquadro richiudibile (o un blocco "segreto" visibile solo al GM, se ti serve);
  - `::: warning` diventa una nota in evidenza;
  - le date della cronologia diventano una linea del tempo.
- **Link `@UUID`** generati in automatico tra luoghi, figure ed eventi. Nel sito restano link normali.

Il sito resta identico. È il build del modulo a decidere come appare ogni costrutto in Foundry.

## 4. Pannello di controllo del modulo

Si apre da *Impostazioni → Aumyr → Pannello* (`game.settings.registerMenu` + ApplicationV2).

- **Lingua dei contenuti:** IT, EN o FR, indipendente dalla lingua dell'interfaccia. Il default è la lingua del client se disponibile, altrimenti EN.
- **Visibilità:** mostra nella sidebar solo i compendi della lingua scelta, raggruppati nella cartella "Aumyr". Si ottiene con un hook sul rendering della directory dei compendi, perché per un GM `pack.visible` è sempre vero.
- **Importa nel mondo:** importa l'Adventure della lingua scelta, oppure solo una parte (lore, mappe, PNG).
- **Cambia lingua dei contenuti già importati:** gli ID sono gli stessi in tutte le lingue, quindi si può riscrivere testo e nomi dei diari importati prendendoli dalla nuova lingua. Note sulle mappe e link restano validi.
- **Stato:** versione, lingue disponibili e voci non tradotte per lingua.

## 5. Fasi di lavoro

| # | Fase | Output |
|---|---|---|
| 0 | **Prerequisiti**: Node 24, `@foundryvtt/foundryvtt-cli`, `.gitignore`, LevelDB e `.DS_Store` fuori dal repo | repo pulito |
| 1 | **Fotografia dell'esistente**: unpack dei compendi attuali in `src/legacy/`, `ids.json` (nome e percorso → `_id`), scene e dnd5e in `src/` | niente si perde, ID preservati |
| 2 | **Generatore**: parse, render, ids, assets, pack. Confronto automatico tra il lore IT generato e i 223 diari attuali (testo e cartelle) | `aumyr-lore-it` equivalente all'attuale |
| 3 | **Migrazione v14 e dnd5e 6.1**: symlink in `Data/modules`, mondo `test-aumyr`, migrazione permanente di scene (Levels) e oggetti e PNG (Activities), re-estrazione, verifica di note, link e immagini | compatibilità `14` / `14.371`, dnd5e `6.1.2` |
| 4 | **Multilingua**: EN e FR dal sito, allineamento, report traduzioni, scene per lingua (mappa con etichette IT o EN) | 3 lingue |
| 5 | **Codice del modulo**: pannello, visibilità, import, cambio lingua, foglio diario e CSS | esperienza completa |
| 6 | **Indipendenza da dnd5e**: manifest e test in `fantastic-depths` | attivabile ovunque |
| 7 | **Release**: GitHub Action su tag (checkout dei due repo, build, zip, release), pubblicazione sull'API pacchetti Foundry, versione `2.0.0`. Errore se `content/ids.json` non è committato, `npm run pull` per singolo compendio, voci dei compendi nel `module.json` generate dalle lingue, commit del sito annotato nelle note di release, ultima 1.x di avviso su `foundryvtt-aumyr-it`. **`CLAUDE.md`** con i flussi di lavoro: testi dal sito, mappe, oggetti e PNG da Foundry, nuova lingua, release, regole su ID e rinomine | release con un tag, flussi documentati |
| 8 | **Contenuti nuovi**: società, cronologia, figure, almanacco. Adventure per lingua, README e cover | modulo completo |

Ogni fase lascia il modulo funzionante. Le fasi 5, 6 e 7 si possono fare in parallelo una volta chiusa la 3.

## 6. Ancora da chiarire, senza urgenza

- **Repo del sito su GitHub:** è pubblico? Se è privato, la Action del modulo avrà bisogno di un token per leggerlo.
- **Ancore `{#id}` nel sito:** posso aggiungerle io nei file del sito dove i titoli non si allineano tra lingue? Va fatto un commit anche in quel repo.
- **`::: details`:** nel modulo deve essere un blocco richiudibile per tutti, o un contenuto visibile solo al GM?
- **Mappe con testo:** il sito ha `aumyr-world-map.jpg` (IT) e `-eng.jpg`. Esiste anche una versione FR, o per il francese si usa quella senza etichette?
