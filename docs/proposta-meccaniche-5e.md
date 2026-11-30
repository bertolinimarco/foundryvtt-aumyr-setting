# Proposta: meccaniche 5e per oggetti, background, specie e PNG

> **Stato: applicato il 30/11/2026** (compendio IT via API dnd5e, poi `npm run pull` in `src/dnd5e`; testi EN/FR in `content/rules/`). Correggi pure questo file: rarità, numeri, poteri, nomi.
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
o 50 mo).

Ogni background usa un **talento d'origine originale di Aumyr** che rende in regole il privilegio
della sua organizzazione. I talenti SRD (Alert, Magic Initiate, Savage Attacker, Skilled) restano
disponibili: il giocatore può sempre scegliere uno di quelli al posto del talento di Aumyr, come
previsto dalle regole 2024 per i background personalizzati.

| Background | Caratteristiche | Talento d'origine | Abilità | Strumento |
|---|---|---|---|---|
| Adepto della Confraternita | Int, Sag, Car | Archivi della Confraternita | Arcano, Indagare | Forniture da calligrafo |
| Adepto della Fede Primordiale | Cos, Int, Sag | Voce del Circolo | Natura, Medicina | Borsa da erborista |
| Cacciatore dell'Occulto | For, Cos, Sag | Marchio del Cacciatore | Religione, Indagare | Forniture da alchimista |
| Esploratore di Dorne | Des, Cos, Sag | Passo dell'Esploratore | Sopravvivenza, Storia | Strumenti da cartografo |
| Figlio di Hardon | For, Cos, Int | Disciplina di Hardon | Atletica, Intimidire | Un set da gioco |
| Guardiano della Frontiera | Des, Cos, Sag | Occhi del Lupo | Sopravvivenza, Percezione | Arnesi da conciatore |
| Luce di Melian | Cos, Sag, Car | Dono della Vita | Medicina, Intuizione | Borsa da erborista |
| Maestro Costruttore | For, Cos, Int | Occhio del Costruttore | Indagare, Storia | Arnesi da muratore |
| Mietitore | Des, Sag, Car | Volere di Vel-Shar | Inganno, Religione | Trucchi per il camuffamento |
| Saggio di Gnosis | Int, Sag, Car | La Conoscenza (include la lingua Askari) | Arcano, Intuizione | Forniture da calligrafo |

## Talenti d'origine di Aumyr

Talenti d'origine (categoria *Origine*, nessun prerequisito, non ripetibili), con potenza in linea
con quelli SRD 2024. "BC" = bonus di competenza. "Riposo lungo" = gli usi si recuperano con un
riposo lungo.

### Archivi della Confraternita
*Gli Adepti hanno accesso alle biblioteche e alla rete della più antica organizzazione del mondo.*
- **Studio metodico.** Quando fai una prova di Intelligenza (Arcano, Storia o Indagare), puoi
  aggiungere 1d4 al risultato. Usi pari al BC per riposo lungo.
- **Rete della Confraternita.** Nelle sedi della Confraternita trovi alloggio modesto gratuito e
  accesso alle biblioteche (narrativo).
- *Foundry*: Activity utilità con tiro 1d4, usi `@prof`, ricarica riposo lungo.

### Voce del Circolo
*Gli adepti della Fede Primordiale ascoltano la Natura e ne sono ascoltati.*
- Conosci il trucchetto **Druidcraft** (SRD).
- Puoi lanciare **Speak with Animals** (SRD) una volta senza spendere slot, poi recuperi questo uso
  con un riposo lungo; puoi lanciarlo anche con i tuoi slot. Saggezza è la caratteristica per
  questi incantesimi.
- *Foundry*: concessione dei due incantesimi dal compendio SRD 2024, il secondo con 1 uso al riposo lungo.

### Marchio del Cacciatore
*I Cacciatori dell'Occulto hanno giurato di distruggere ciò che non dovrebbe oltrepassare il velo.*
- **Marchio.** Azione bonus: segni un non morto o un immondo che vedi entro 9 m per 1 minuto. La
  prima volta in ogni tuo turno che lo colpisci con un attacco, infliggi 1d4 danni radiosi extra.
  Usi pari al BC per riposo lungo.
- **Conoscenza del velo.** Hai vantaggio alle prove di Intelligenza (Religione) per ricordare
  informazioni su non morti, immondi e culti.
- *Foundry*: Activity con effetto "Marchiato" sul bersaglio (danno extra applicato a mano o con il
  danno dell'attività), usi `@prof`.

### Passo dell'Esploratore
*Gli Esploratori di Dorne attraversano rovine e terre estreme come altri attraversano una piazza.*
- Ottieni una **velocità di scalata** pari alla tua velocità a piedi.
- Hai vantaggio alle prove di Saggezza (Sopravvivenza) per orientarti e non perderti.
- *Foundry*: effetto che imposta la velocità di scalata uguale a quella a piedi.

### Disciplina di Hardon
*La disciplina dei Figli di Hardon li tiene saldi dove altri fuggirebbero.*
- Hai vantaggio ai tiri salvezza per evitare o terminare la condizione **spaventato**.
- **Tenere la linea.** Reazione: quando un alleato entro 9 m che può vederti o sentirti fallisce un
  tiro salvezza contro spaventato, può ripeterlo e deve usare il nuovo risultato. Usi pari al BC
  per riposo lungo.
- *Foundry*: Activity reazione con usi `@prof`; il vantaggio contro spaventato è una nota.

### Occhi del Lupo
*I Guardiani della Frontiera vegliano sugli avamposti, anche di notte.*
- Ottieni **scurovisione** entro 18 m; se l'hai già, la sua portata aumenta di 9 m.
- Hai vantaggio alle prove di Saggezza (Sopravvivenza) per seguire tracce.
- *Foundry*: effetto sulla scurovisione.

### Dono della Vita
*Pochi nascono con il Dono della Vita: curano con il tocco e avvertono il male.*
- **Tocco di Melian.** Azione: tocchi una creatura, che recupera 1d6 + BC punti ferita; in
  alternativa, termini su di lei la condizione **avvelenato**. Usi pari al BC per riposo lungo.
- **Senso del velo.** Azione: fino alla fine del tuo prossimo turno sai se entro 9 m ci sono non
  morti, e dove. Una volta per riposo lungo.
- *Foundry*: Activity di cura con formula `1d6 + @prof` e usi `@prof`; Activity utilità 1/riposo lungo.

### Occhio del Costruttore
*I Maestri Costruttori sanno come si regge una struttura, e come cade.*
- Hai vantaggio alle prove di Intelligenza (Indagare) per trovare porte segrete, passaggi nascosti
  e trappole in muri, pavimenti e costruzioni.
- I tuoi attacchi con armi infliggono **danni doppi a oggetti e strutture**.
- *Foundry*: note sul talento (non automatizzabile).

### Volere di Vel-Shar
*I Mietitori si nascondono tra corti ed eserciti, e raccolgono ciò che la morte lascia.*
- **Doppia vita.** Hai una seconda identità credibile, con conoscenze e documenti; hai vantaggio
  alle prove di Carisma (Inganno) per nascondere la tua fede o la tua vera identità.
- **Raccolto.** Quando una creatura che vedi entro 9 m scende a 0 punti ferita, puoi usare la
  reazione per ottenere punti ferita temporanei pari a 1d8 + BC. Una volta per riposo breve o lungo.
- *Foundry*: Activity reazione che concede PF temporanei `1d8 + @prof`, 1 uso.

### La Conoscenza
*I Saggi di Gnosis padroneggiano la Conoscenza, fonte di poteri paragonabili a quelli dei grandi
incantatori.*
- Impari un trucchetto a tua scelta dalle liste del Chierico, del Druido o del Mago (Intelligenza,
  Saggezza o Carisma, a scelta, è la caratteristica per gli incantesimi di questo talento).
- Puoi lanciare **Identify** (SRD) una volta senza spendere slot, poi recuperi questo uso con un
  riposo lungo; puoi lanciarlo anche con i tuoi slot.
- **Lingua degli Antichi.** Sai leggere, scrivere e parlare l'**Askari**, il linguaggio degli
  Antichi, e quindi vedi e leggi le iscrizioni Askari nascoste agli altri (vedi "Lingua Askari").
- *Foundry*: avanzamento a scelta del trucchetto + concessione di Identify con 1 uso al riposo lungo;
  lingua "Askari" aggiunta come lingua personalizzata (effetto sulle lingue del personaggio).

### Testi e traduzioni

I talenti non sono nel sito: nomi e testi IT/EN/FR stanno in `content/rules/<lingua>.yml` (id →
nome e testo), che il build usa come per gli altri testi. Le traduzioni EN e FR le preparo io e le
rivedi tu. Se un giorno i talenti finiranno anche nel sito (per esempio sotto ogni background),
il build può prenderli da lì come fa con le descrizioni.

## Specie: Nativo (regole 2024)

Nel 2024 i bonus alle caratteristiche vengono dal background: il Nativo **perde** +1 Costituzione e
+1 Saggezza.

- tipo Umanoide, taglia Media, velocità 9 m;
- **Tradizione**: competenza in Storia (custodi di pergamene, profezie e istituzioni);
- **Lingua degli Antichi**: conosci l'**Askari** (vedi "Lingua Askari");
- **Il Marchio**: tratto narrativo, senza meccaniche.

## Lingua Askari

Lingua rara degli Antichi, con una proprietà speciale: **le iscrizioni Askari si rivelano solo a
chi la conosce**. Chi conosce l'Askari vede e può leggere testi e scritte Askari (su rovine,
Portali, Osservatori, manufatti) che agli altri appaiono come semplici decorazioni o restano del
tutto invisibili.

La conoscono: i **Nativi** (tratto di specie) e i **Saggi di Gnosis** (talento La Conoscenza).

*Foundry*: lingua personalizzata "Askari" aggiunta da un effetto del tratto o del talento. La
rivelazione delle scritte è narrativa: il DM mostra le iscrizioni solo a chi conosce la lingua,
per esempio con pagine dei diari visibili solo a quei giocatori.

## Domande

Risolte: vedi "Decisioni".
