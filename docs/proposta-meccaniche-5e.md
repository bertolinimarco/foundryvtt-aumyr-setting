# Proposta: meccaniche 5e per oggetti, background, specie e PNG

> **Stato: decisioni prese il 30/11/2026 (vedi "Decisioni"), da applicare.** Correggi pure questo file: rarità, numeri, poteri, nomi.
> Una volta approvato lo applico nel compendio IT tramite l'API di dnd5e, poi `npm run pull`.
> Nomi e descrizioni restano quelli del sito: qui si decidono solo le meccaniche.

## Principi

- **SRD 5.2 come base** (regole 2024, CC-BY-4.0): incantesimi, condizioni, regole, talenti e
  blocchi statistici dell'SRD si usano così come sono (compendi `*24` di dnd5e, licenza CC-BY-4.0
  verificata documento per documento).
- **Meccaniche originali di Aumyr** dove l'SRD non basta: talenti, tratti, poteri degli oggetti,
  azioni dei PNG inventati da noi, purché compatibili con dnd5e, coerenti con le regole 2024 e
  usabili in Foundry (Activities ed effetti automatizzabili). Nomi e testi sono nostri: niente che
  sia copiato da contenuti non SRD (es. i talenti "Healer" o "Lucky" del manuale 2024 non si
  usano, ma si può creare un talento di Aumyr con una funzione simile e un testo originale).
- **Fonte "Aumyr"** su ogni documento (`source.book: "Aumyr"`). Dove la base è SRD, `license:
  CC-BY-4.0` e attribuzione nei crediti (vedi sotto).
- **Niente marchi registrati.** Al posto di "D&D 5e" si scrive "5e" (es. "Aumyr – Oggetti 5e (IT)").
  L'id di sistema `dnd5e` resta, è solo tecnico.
- **Il sito decide solo il testo.** Il build sovrascrive soltanto nome e descrizione; Activities,
  effetti, rarità, sintonia, danni, proprietà restano quelli definiti qui (in `src/dnd5e`). Se la
  descrizione sul sito cambia, l'oggetto in Foundry cambia solo nel testo.
- **Poteri automatizzabili** dove dnd5e lo consente: Activities (attacco, danno, tiro salvezza,
  incantesimo, utilità) e Active Effects (CA, resistenze, vantaggi).
- **Regole non automatizzabili** (es. "nessun danno dal soffio dei draghi", la maledizione della
  Lanterna) in un file separato e tradotto, `content/rules/<lingua>.yml` (id oggetto → testo), che il
  build aggiunge in fondo alla descrizione del sito in un riquadro "Regole". Così non si perdono
  quando la descrizione viene rigenerata.
- **Usi giornalieri** con ricarica all'alba (`1/alba`), come negli oggetti SRD.
- **Lingue**: le Activities senza nome mostrano il nome standard di dnd5e nella lingua dell'utente
  ("Attacco"/"Attack"/"Attaque"); gli effetti con un nome proprio si traducono in `content/system.yml`.

## Legale

Testo di attribuzione (README, descrizione del modulo, pagina "Crediti" nei diari):

> This work includes material from the System Reference Document 5.2 ("SRD 5.2") by Wizards of
> the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2 is licensed under the
> Creative Commons Attribution 4.0 International License, available at
> https://creativecommons.org/licenses/by/4.0/legalcode.

Da sistemare insieme:
- etichette dei compendi "D&D 5e" → "5e";
- le immagini dei token di Kartaros, Mardok e Orog-Mar puntano a `systems/dnd5e/tokens/...`:
  sono del sistema dnd5e, non vengono ridistribuite (solo un percorso), quindi vanno bene; in
  futuro si possono sostituire con illustrazioni di Aumyr come quella di Altus.

## Decisioni (30/11/2026)

1. **Lama della Notte Profonda**: morte istantanea sul critico contro una creatura mortale.
2. **Kartaros**: Ancient Red Dragon (GS 24).
3. **Orog-Mar**: Gladiator (GS 5) con il tratto Aggressive.
4. **Regole 2024 (SRD 5.2)** per background e, di conseguenza, per tutto il resto: PNG dai blocchi
   2024, oggetti e incantesimi nelle versioni 2024, specie senza bonus alle caratteristiche.
5. **Calice, Dogma, Manto**: potenza fedele al sito.
6. **Cubo delle Ere, Seme del Mondo, Nodo di Energia**: solo narrativi finché il sito non li completa.

## PNG

Oggi sono blocchi SRD 5.1 (2014) rinominati: si sostituiscono con i blocchi **SRD 5.2** equivalenti
(compendio `dnd5e.actors24`), fonte "Aumyr", testo dal sito.

| PNG | Base attuale (SRD 5.1) | GS | Proposta |
|---|---|---|---|
| **Altus** | Archmage | 12 | Va bene così. Arcimago, membro dei Saggi di Gnosis: si può aggiungere nell'inventario **Vesti della Conoscenza**. |
| **Kartaros** | Adult Red Dragon | 17 | **Ancient Red Dragon** (GS 24, SRD 5.2): il sito lo descrive come *antico* dragone rosso. |
| **Mardok** | Aboleth | 10 | Va bene: aberrazione telepatica che schiavizza. Azioni leggendarie e di tana già presenti. |
| **Orog-Mar** | Orc | 1/2 | **Gladiator** (GS 5, SRD 5.2) come base, taglia Grande, con il tratto **Aggressive** e armi: ascia bipenne e giavellotti. |

## Oggetti

| Oggetto | Tipo 5e | Rarità | Sintonia | Meccaniche principali |
|---|---|---|---|---|
| Asta Askari | oggetto meraviglioso (verga) | non comune | no | luce come torcia senza combustibile; asta allungabile 3 m; indistruttibile |
| Calice di Melian | oggetto meraviglioso | artefatto | sì (devoto di Melian per i poteri sacri) | acqua benedetta a volontà; *Heal* 1/alba; *Raise Dead* 1/settimana; luce diurna 9 m; simbolo sacro |
| Cubo delle Ere | oggetto meraviglioso | artefatto | — | solo narrativo (voce incompleta); luce fioca 1,5 m |
| Dogma | scudo | leggendario | sì | +1 (CA +3 totale); immune a spaventato, affascinato, sonno magico; nessun danno dal soffio dei draghi; *Antimagic Field* su sé + 1 creatura, 1/alba |
| Frammenti dello Specchio | consumabile (5 frammenti) | artefatto | no | portale per il Piano Inverso (*Plane Shift*, destinazione fissa); al ritorno TS Saggezza CD 15 o follia a breve termine |
| Guanti della Creazione | oggetto meraviglioso | artefatto | sì | *Mending* a volontà; *Stone Shape* 1/alba; *Fabricate* 1/alba |
| Lama della Notte Profonda | arma (spada lunga) | leggendario | sì | +2; su colpo critico contro una creatura mortale (non costrutto, non morto, non immondo, non celestiale): **morte istantanea** (come la *Vorpal Sword* SRD) — vedi domanda 1 |
| Lanterna della Morte | oggetto meraviglioso, **maledetto** | molto raro | sì | 1/alba: luce verde 9 m per 10 minuti, nella luce si vedono invisibili ed eterei, illusioni rivelate, porte segrete trovate, oggetti identificati (*See Invisibility* + *Identify*); +1 CD incantesimi di necromanzia; **maledizione**: ogni accensione una creatura entro 9 m (scelta del DM) muore |
| Luce Eterna | arma (arco lungo) | molto raro | sì | +1; non serve munizione (frecce di luce); +2d6 radiosi contro non morti e immondi; luce rossa fioca 3 m al buio |
| Manto di Savas | oggetto meraviglioso (mantello) | leggendario | sì | vantaggio a Furtività in ambiente naturale; comprendere e parlare tutte le lingue (*Tongues* permanente); *Invisibility* 1/alba; *Alter Self* 1/alba |
| Mordifiamma | arma (martello da guerra, argentato) | raro | sì | come *Flame Tongue* SRD: azione bonus per accendere, +2d6 fuoco, luce intensa 12 m e fioca altri 12 m; le armi forgiate o riparate con il maglio diventano magiche (narrativo, decide il DM) |
| Nodo di Energia | oggetto meraviglioso | artefatto | no | solo narrativo: fonte di energia per fornaci, laboratori, forse Portali |
| Seme del Mondo | oggetto meraviglioso | artefatto | — | solo narrativo (voce incompleta) |
| Teschio di Ossidiana | oggetto meraviglioso | molto raro | no | una domanda al giorno sul futuro (*Divination* 1/alba, senza componenti); indistruttibile |
| Vesti della Conoscenza | oggetto meraviglioso (vesti) | raro | sì (incantatore) | +2 CA se non si indossa armatura; incantesimi senza componenti materiali prive di costo (automatico non possibile: nota) |

Correzioni ai dati attuali emerse dall'analisi:
- **Luce Eterna** ha le proprietà *leggera* e *portata*: un arco lungo SRD è *munizioni*, *pesante*, *a due mani*, gittata 45/180 m.
- **Mordifiamma** è marcato *a due mani*: il martello da guerra SRD è *versatile* (1d8/1d10).
- **Asta Askari** è un "consumabile": diventa oggetto meraviglioso, perché non si consuma.
- **Asta Askari** richiede sintonia: la descrizione non lo giustifica, la tolgo.

## Background (regole 2024, SRD 5.2)

Ogni background 2024 dà: aumento di caratteristiche su 3 caratteristiche (+2/+1 o +1/+1/+1, a
scelta del giocatore), un **talento d'origine**, 2 abilità, 1 strumento, equipaggiamento (pacchetto
o 50 mo). Nell'SRD 5.2 i talenti d'origine sono solo quattro: **Alert, Magic Initiate (Chierico,
Druido o Mago), Savage Attacker, Skilled**.

| Background | Caratteristiche | Talento d'origine | Abilità | Strumento |
|---|---|---|---|---|
| Adepto della Confraternita | Int, Sag, Car | Magic Initiate (Mago) | Arcano, Indagare | Forniture da calligrafo |
| Adepto della Fede Primordiale | Cos, Int, Sag | Magic Initiate (Druido) | Natura, Medicina | Borsa da erborista |
| Cacciatore dell'Occulto | For, Cos, Sag | Savage Attacker | Religione, Indagare | Forniture da alchimista |
| Esploratore di Dorne | Des, Cos, Sag | Skilled | Sopravvivenza, Storia | Strumenti da cartografo |
| Figlio di Hardon | For, Cos, Int | Savage Attacker | Atletica, Intimidire | Un set da gioco |
| Guardiano della Frontiera | Des, Cos, Sag | Alert | Sopravvivenza, Percezione | Arnesi da conciatore |
| Luce di Melian | Cos, Sag, Car | Magic Initiate (Chierico) | Medicina, Intuizione | Borsa da erborista |
| Maestro Costruttore | For, Cos, Int | Skilled | Indagare, Storia | Arnesi da muratore |
| Mietitore | Des, Sag, Car | Magic Initiate (Chierico) | Inganno, Religione | Trucchi per il camuffamento |
| Saggio di Gnosis | Int, Sag, Car | Skilled | Arcano, Intuizione | Forniture da calligrafo |

Il privilegio narrativo di ogni organizzazione (Rete della Confraternita, Ospitalità del Circolo…)
non esiste più come regola nel 2024: resta nel testo del sito.

## Specie: Nativo (regole 2024)

Nel 2024 i bonus alle caratteristiche vengono dal background: il Nativo **perde** +1 Costituzione e
+1 Saggezza.

- tipo Umanoide, taglia Media, velocità 9 m;
- **Tradizione**: competenza in Storia (custodi di pergamene, profezie e istituzioni);
- **Il Marchio**: tratto narrativo, senza meccaniche.

## Domande

Risolte: vedi "Decisioni".
