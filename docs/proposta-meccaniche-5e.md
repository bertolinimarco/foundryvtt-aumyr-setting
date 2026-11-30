# Proposta: meccaniche 5e per oggetti, background, specie e PNG

> **Stato: bozza da rivedere.** Correggi pure questo file: rarità, numeri, poteri, nomi.
> Una volta approvato lo applico nel compendio IT tramite l'API di dnd5e, poi `npm run pull`.
> Nomi e descrizioni restano quelli del sito: qui si decidono solo le meccaniche.

## Principi

- **Solo contenuti SRD 5.1** (regole 2014, CC-BY-4.0): incantesimi, condizioni, regole e blocchi
  statistici citati qui sono tutti nel System Reference Document 5.1. Niente che sia solo nei
  manuali.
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

> This work includes material taken from the System Reference Document 5.1 ("SRD 5.1") by
> Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document.
> The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License
> available at https://creativecommons.org/licenses/by/4.0/legalcode.

Da sistemare insieme:
- etichette dei compendi "D&D 5e" → "5e";
- le immagini dei token di Kartaros, Mardok e Orog-Mar puntano a `systems/dnd5e/tokens/...`:
  sono del sistema dnd5e, non vengono ridistribuite (solo un percorso), quindi vanno bene; in
  futuro si possono sostituire con illustrazioni di Aumyr come quella di Altus.

## PNG

Sono già blocchi SRD 5.1 rinominati. Proposta: fonte "Aumyr", testo dal sito, blocco SRD come base.

| PNG | Base attuale (SRD 5.1) | GS | Proposta |
|---|---|---|---|
| **Altus** | Archmage | 12 | Va bene così. Arcimago, membro dei Saggi di Gnosis: si può aggiungere nell'inventario **Vesti della Conoscenza**. |
| **Kartaros** | Adult Red Dragon | 17 | Il sito lo descrive come *antico* dragone rosso: passare ad **Ancient Red Dragon** (GS 24, SRD). In alternativa resta adulto. |
| **Mardok** | Aboleth | 10 | Va bene: aberrazione telepatica che schiavizza. Azioni leggendarie e di tana già presenti. |
| **Orog-Mar** | Orc | 1/2 | Troppo debole per un "gigantesco orco, capo di un clan". Proposta: **Gladiator** (GS 5, SRD) come base, taglia Grande, con il tratto **Aggressive** dell'Orc SRD e armi: ascia bipenne e giavellotti. Alternativa: **Veteran** (GS 3). |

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

## Background (regole 2014)

Ogni background SRD 2014 dà: 2 abilità, 2 tra strumenti e lingue, equipaggiamento, un privilegio
narrativo. Proposta:

| Background | Abilità | Strumenti / lingue | Privilegio (narrativo) |
|---|---|---|---|
| Adepto della Confraternita | Arcano, Indagare | 2 lingue | **Rete della Confraternita**: alloggio e accesso alle biblioteche nelle sedi della Confraternita |
| Adepto della Fede Primordiale | Natura, Medicina | borsa da erborista, 1 lingua | **Ospitalità del Circolo**: rifugio e aiuto presso i Circoli e i loro eremiti |
| Cacciatore dell'Occulto | Religione, Indagare | 1 lingua, 1 strumento | **Sulle tracce del velo**: riconosci segni di culti e non morti; contatti nella Fratellanza Rossa |
| Esploratore di Dorne | Sopravvivenza, Storia | strumenti da cartografo, 1 lingua | **Guida esperta**: trovi sempre la strada e un riparo nelle terre selvagge e tra le rovine |
| Figlio di Hardon | Atletica, Intimidire | un set da gioco, veicoli (terrestri) | **Disciplina di Hardon**: rango riconosciuto tra soldati, strateghi e corti |
| Guardiano della Frontiera | Sopravvivenza, Percezione | 1 strumento, 1 lingua | **Avamposti**: accoglienza nei villaggi di frontiera e presso la Guardia del Lupo |
| Luce di Melian | Medicina, Intuizione | borsa del guaritore, 1 lingua | **Dono della Vita**: benvenuto ovunque si curi; senti la presenza del male e dei non morti (narrativo) |
| Maestro Costruttore | Indagare, Storia | arnesi da muratore, arnesi da falegname | **Corporazione**: lavoro, alloggio e consulenze presso i Maestri Costruttori |
| Mietitore | Inganno, Religione | trucchi per il camuffamento, 1 lingua | **Identità nascosta**: una seconda identità solida, contatti segreti del culto di Vel-Shar |
| Saggio di Gnosis | Arcano, Intuizione | 2 lingue | **Consigliere**: udienza presso autorità e Confraternita; a volte venerato come Prescelto |

Alternativa da valutare: background **2024** (SRD 5.2), che danno anche +2/+1 o +1/+1/+1 alle
caratteristiche e un talento d'origine (Magic Initiate, Healer, Tough…). Sono più completi, ma
richiedono regole 2024 anche per il resto del gruppo.

## Specie: Nativo

Attuale: +1 Costituzione, +1 Saggezza, taglia Media, velocità 9 m, tratto **Il Marchio**.

Proposta:
- lingue: Comune e Nativo;
- **Tradizione**: competenza in Storia (custodi di pergamene, profezie e istituzioni);
- **Il Marchio**: resta un tratto narrativo, senza meccaniche (riguarda i neonati e la cultura).

## Domande per te

1. **Lama della Notte Profonda**: morte istantanea sul critico (come la *Vorpal Sword*) oppure tiro
   salvezza su Costituzione CD 18 per non scendere a 0 PF? La prima è fedele al testo, la seconda
   più gestibile al tavolo.
2. **Kartaros**: antico (GS 24) o adulto (GS 17)?
3. **Orog-Mar**: Gladiator (GS 5) o Veteran (GS 3) come base?
4. **Background**: 2014 come proposto, o 2024?
5. **Calice, Dogma, Manto**: sono molto potenti (artefatti/leggendari). Va bene così, o li
   vuoi più contenuti?
6. **Cubo delle Ere, Seme del Mondo, Nodo di Energia**: restano solo narrativi finché il sito non li
   completa?
