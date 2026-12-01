# Proposta: i Personaggi famosi come personaggi 5e con classe e livello

> **Stato: approvata il 01/12/2026** (decisioni in fondo). **Fatti** (01/12/2026): Altus, la specie Nativo e tutti i personaggi vivi (Serenil, Herras, Avonder,
> Argonos, Hakkan III, Narak, Mannequin) più Paartuk e i personaggi storici (Arak-Thorak GS 13,
> Tar-Alund 12, Beonur 11, Arrus Highpine 9, Arvath Lindale 9). Arvath usa il background
> Esploratore di Dorne. Tutti come schede NPC con le classi.
> Differenze rispetto al testo sotto: il potere di luce di Serenil si chiama **Splendore di Melian**
> ("Luce di Melian" è un background, che lei usa); Serenil ha il background Luce di Melian, Narak
> Adepto della Fede Primordiale, Hakkan Adepto della Confraternita; incantesimi non SRD sostituiti.
> **Prima: bozza da approvare.** Correggi pure questo file: classi, livelli, caratteristiche,
> incantesimi, poteri. Una volta approvata la applico nel compendio IT (`aumyr-npcs-it`), poi
> `npm run pull`; i testi EN/FR dei poteri di Aumyr vanno in `content/rules/`.
> Nomi, descrizioni e ritratti restano quelli del sito (`almanac/characters.md`).

## Principi

- **Classi SRD 5.2** (compendio `dnd5e.classes24`, regole 2024, CC-BY-4.0): le 12 classi dal livello
  1 al 20 con la loro sottoclasse SRD, i 340 incantesimi di `dnd5e.spells24`, i talenti e i doni
  epici di `dnd5e.feats24`. Le schede si costruiscono con l'avanzamento di classe di dnd5e, che
  aggiunge da solo i privilegi di ogni livello.
- **Poteri di Aumyr originali**: talenti con nome e testo nostri, automatizzati dove possibile
  (Activities ed Active Effects), il resto spiegato nel riquadro "Regole". Sono ciò che rende
  unico ogni personaggio. Nessun testo copiato da manuali non SRD.
- **Schede NPC con le classi** (decisione 01/12/2026): scheda compatta da PNG con GS stimato, ma con
  classi, livelli, slot e incantesimi completi. I PF seguono la regola dei mostri (dado vita della
  taglia: Media = d8). GS: Altus 14, Avonder 13, Serenil 12, Narak 11, Herras 10, Argonos 8,
  Mannequin 7, Hakkan III 3; Paartuk 15 (Mummy Lord).
- **Specie**: quelle del sito, con i tratti 2024 dell'SRD quando corrispondono (Umano, Elfo, …).
- **Background SRD 5.2**: Accolito, Criminale, Saggio, Soldato (gli unici quattro nell'SRD), con il
  loro talento d'origine. Dove nessuno calza si usa quello più vicino e lo si dichiara.
- **Priorità**: prima i personaggi vivi (si incontrano in gioco), poi quelli storici, utili per
  flashback, visioni, fantasmi o avventure nel passato.

## Riepilogo

| Personaggio | Specie | Classe (sottoclasse SRD) | Liv. | Background | Poteri di Aumyr |
|---|---|---|---|---|---|
| **Altus** | Umano | Mago (Evocatore) | 20 | Saggio di Gnosis (Aumyr) | Prescelto di Normod · Codice inflessibile · Vesti della Conoscenza |
| **Serenil Emuniel** | da definire (lunga vita) | Chierica (Dominio della Vita) | 17 | Accolito | Prescelta di Melian · Premonizione |
| **Herras l'Immortale** | Costrutto (forma umana) | Paladino (Giuramento di Devozione) | 15 | Soldato | Corpo costrutto · Mente inviolabile · Anima immortale · Guardiano della Profetessa |
| **Avonder** | Umano (sangue fatato) | Bardo (Sapienza) 12 / Mago (Evocatore) 5 / Ladro (Furfante) 3 | 20 | Saggio | Sangue di ninfa · Archivista di Gnosis · Mani d'Arcanista · Vecchie conoscenze |
| **Argonos** | Umano | Guerriero (Campione) 10 / Ladro (Furfante) 3 | 13 | Criminale | Re di Damodar · Lupo di mare |
| **Hakkan III** | Umano | Bardo (Collegio della Sapienza) | 9 | Saggio (al posto di "Nobile") | Paranoia imperiale · Araldo della Luce |
| **Narak** | Nativo | Druido (Circolo della Terra) | 15 | Accolito | Tra i mondi · Eco del Piano Temporale · Profeta |
| **Mannequin** | Spirito (Folletto) | Bardo (Collegio della Sapienza) | 12 | Criminale | Molte maschere · Natura di spirito · Illusione vivente |
| Paartuk il Caduto | — | mostro: Mummy Lord (GS 15) | — | — | Re di Thanaros |
| *Storici* | | | | | |
| Arak-Thorak | Nativo | Barbaro (Berserker) | 17 | Soldato | Cavalcadraghi · Profeta del Grande Padre |
| Beonur | Umano | Barbaro (Berserker) | 15 | Soldato | Unificatore dei clan |
| Arrus Highpine | Umano | Guerriero (Campione) | 12 | Saggio | Lettore del campo di battaglia · Filosofo |
| Arvath Lindale | Umano | Ladro (Furfante) | 12 | Saggio | Esploratore degli Askari |
| Tar-Alund | Nativo | Druido (Circolo della Terra) | 17 | Accolito | Veggente cieco · Profezia dei Cinque |

## Un talento comune: «Prescelto»

I Prescelti degli dèi (Altus di Normod, Serenil di Melian) condividono una base, più un dono
diverso per ogni divinità. Così in futuro si possono aggiungere altri Prescelti con poco lavoro.

**Prescelto** (talento di Aumyr, prerequisito: scelto da una divinità, decide il DM)
- *Vita lunga*: invecchi di un anno ogni dieci; non puoi essere invecchiato dalla magia.
- *Voce del dio*: una volta per riposo lungo lanci *Commune* senza slot e senza componenti
  materiali (la divinità risponde sempre, a modo suo).
- *Dono*: un beneficio legato alla divinità (sotto, per ciascuno).

## Dettaglio

### Altus — Mago (Evocatore) 20
- **Caratteristiche** (come costruito: 27 punti + background + aumenti): For 8, Des 14, Cos 16, Int 21,
  Sag 14, Car 10; 142 PF; CA 14 con le Vesti (17 con *Mage Armor*).
- **Origine**: Umano (Intraprendente, Abile → Indagare, Versatile → *Alert*); background **Saggio di
  Gnosis** di Aumyr (Arcano, Intuizione, calligrafo, talento *La Conoscenza*: *Guidance*, *Identify*
  1/riposo lungo, lingua Askarian).
- **Dalla classe (SRD)**: Recupero arcano, Studioso, Memorizzare incantesimo, Rituali;
  Evocatore: Trucchetto potenziato, Scolpire incantesimi, Evocazione potenziata, Sovraccarico.
- **Padronanza degli incantesimi** (liv. 18): *Shield* e *Misty Step* a volontà.
- **Incantesimi distintivi** (liv. 20): *Counterspell* e *Fly*.
- **Dono epico** (liv. 19): *Boon of Spell Recall* (+1 Int).
- **Incantesimi principali**: *Detect Magic*, *Detect Thoughts*, *Invisibility*, *Lightning Bolt*,
  *Dispel Magic*, *Cone of Cold*, *Scrying*, *Teleport*, *Mind Blank*, *Wish* (9°), più trucchetti
  da Evocatore. Lista completa nella scheda.
- **Equipaggiamento**: Vesti della Conoscenza (già nel modulo), un bastone e un libro degli
  incantesimi.

**Poteri di Aumyr**
- **Prescelto di Normod** — talento *Prescelto*, con il dono:
  - *Sapere arcano e divino*: competenza doppia (maestria) in Arcano, Religione e Storia; puoi
    preparare *Divination* e *Commune* come incantesimi da mago (contano come tali).
  - Automazione: effetto attivo sulle abilità; i due incantesimi sono nella scheda come "sempre
    preparati".
- **Codice inflessibile** — vantaggio ai tiri salvezza contro affascinato; chi tenta di leggergli i
  pensieri (*Detect Thoughts* e simili) deve superare un tiro salvezza su Intelligenza contro la sua
  CD degli incantesimi o non ottiene nulla, e Altus sa chi ci ha provato.

### Serenil Emuniel — Chierica (Dominio della Vita) 17
- **Caratteristiche**: For 10, Des 12, Cos 14, Int 14, Sag 20, Car 16.
- **Dalla classe (SRD)**: Incanalare Divinità, Intervento divino, Colpi potenziati; Dominio della
  Vita: Discepolo della Vita, Preservare la vita, Guaritore benedetto, Guarigione suprema (liv. 17).
- **Incantesimi principali**: *Cure Wounds*, *Guiding Bolt*, *Bless*, *Revivify*, *Spirit Guardians*,
  *Death Ward*, *Mass Cure Wounds*, *Greater Restoration*, *Heal*, *Divination*, *Resurrection*,
  *Mass Heal* (9°).

**Poteri di Aumyr**
- **Prescelta di Melian** — talento *Prescelto*, con il dono:
  - *Luce di Melian*: come azione bonus emani luce intensa per 9 m (e fioca per altri 9) per
    1 minuto; i non morti e gli immondi nella luce intensa hanno svantaggio ai tiri per colpirti e
    gli alleati nella luce recuperano 1d6 PF all'inizio del loro turno. Una volta per riposo lungo.
  - Automazione: Activity "Utilità" con effetto luce sul token (come gli oggetti luminosi) e
    guarigione da applicare a mano.
- **Premonizione** — non puoi essere sorpresa; quando si tira l'iniziativa, tu e gli alleati entro
  9 m aggiungete il tuo modificatore di Saggezza. Una volta per riposo lungo, come reazione quando
  una creatura entro 18 m tira un d20, puoi dire "l'ho visto": quella creatura ritira il dado e usa
  il nuovo risultato.

> Da decidere: possiede il **Calice di Melian**? Se sì va nel suo inventario (come le Vesti per
> Altus) e si rivede *Luce di Melian* per non duplicare la luce del Calice.

### Herras l'Immortale — Paladino (Giuramento di Devozione) 15
- **Caratteristiche**: For 18, Des 10, Cos 16, Int 10, Sag 14, Car 16.
- **Dalla classe (SRD)**: Imposizione delle mani, Stili di combattimento (*Defense*), *Divine
  Smite*, Attacco extra, Aura di protezione, Colpi radiosi, Tocco ristoratore; Devozione: Arma
  sacra, Aura di devozione.
- **Equipaggiamento**: armatura completa, scudo, spada lunga.

**Poteri di Aumyr**
- **Corpo costrutto** — sei un Costrutto (gli effetti che colpiscono solo umanoidi non ti colpiscono);
  immunità ai danni da veleno e alle condizioni avvelenato e indebolimento; non hai bisogno di
  mangiare, bere, respirare o dormire (il riposo lungo è un'attività leggera di 6 ore).
  Automazione: effetto attivo (immunità e tipo di creatura).
- **Mente inviolabile** — immunità alle condizioni affascinato e spaventato; nessuna magia può
  leggere i tuoi pensieri o controllarti. Automazione: effetto attivo.
- **Anima immortale** — se scendi a 0 punti ferita non fai tiri salvezza contro la morte: il corpo
  si spegne. Se resta almeno in parte intatto, in 1d10 giorni l'anima lo rianima con 1 PF; se è
  distrutto, l'anima ne cerca un altro (decide il DM). Solo un rituale specifico, scoperto
  nell'avventura, può distruggerla.
- **Guardiano della Profetessa** — reazione: quando una creatura entro 1,5 m da te viene colpita da
  un attacco, puoi subire tu il colpo al suo posto (danni ed effetti). Se la creatura è Serenil,
  hai resistenza a quei danni.

### Avonder — Bardo (Collegio della Sapienza) 12 / Mago (Evocatore) 5 / Ladro (Furfante) 3
Il personaggio più particolare: studioso, cercatore di oggetti, sangue di stregone e ninfa,
"vecchie conoscenze" ovunque. Livello 20 come Altus, ma tutt'altro profilo: Altus è potenza
arcana pura, Avonder sa un po' di tutto e trova sempre il modo.

- **Multiclasse (regole 2024 SRD)**: serve almeno 13 nella caratteristica principale di ogni classe
  (Carisma per il bardo, Intelligenza per il mago, Destrezza per il ladro): soddisfatto.
- **Caratteristiche**: For 8, Des 16, Cos 14, Int 18, Sag 12, Car 20 (con gli aumenti di bardo 4, 8,
  12 e mago 4).
- **Perché queste classi**
  - *Bardo 12 (Sapienza)*: il cuore del personaggio. Ispirazione bardica, Maestria, Parole
    taglienti, **Segreti magici** (incantesimi da qualsiasi lista), Scoperte magiche.
  - *Mago 5 (Evocatore)*: il libro degli incantesimi e i **rituali** (studia e copia la magia che
    trova), Studioso, Memorizzare incantesimo (cambia un incantesimo preparato dopo un riposo breve).
    L'Evocatore è l'unica sottoclasse SRD; al livello 3 dà Studioso di evocazione e Trucchetto
    potenziato, poco importanti per lui.
  - *Ladro 3 (Furfante)*: Attacco furtivo, Azione scaltra, Gergo dei ladri, Maestria in più, e dal
    Furfante **Mani veloci** (azione bonus per usare un oggetto o disattivare una trappola) e
    Lavoro al secondo piano. Il "cercatore di vari oggetti".
- **Incantesimi**: livello da incantatore 17 (bardo 12 + mago 5), quindi slot fino al 9° livello.
  Bardo (Carisma): *Identify*, *Comprehend Languages*, *Dispel Magic*, *Legend Lore*, *Arcane Eye*,
  *Mass Suggestion*, *Teleportation Circle*; Segreti magici: *Counterspell* e forse *Wish* (da
  decidere). Mago (Intelligenza), soprattutto rituali: *Detect Magic*, *Find Familiar*, *Tiny Hut*,
  *Comprehend Languages*.
- **Limite delle regole**: i doni epici si ottengono solo al livello 19 di una classe, quindi
  Avonder non ne ha (Altus sì). Lo compensano i poteri di Aumyr.

**Poteri di Aumyr**
- **Sangue di ninfa** — vantaggio ai tiri salvezza contro affascinato; la magia non può
  addormentarti; parli Silvano. Una volta per riposo lungo, in un bosco o in un luogo naturale,
  lanci *Pass without Trace* senza slot.
- **Archivista di Gnosis** — lanci *Identify* a volontà, senza componenti materiali. Durante un
  riposo breve puoi studiare un oggetto magico: scopri se è maledetto, chi l'ha creato (se un
  Arcanista) e una proprietà nascosta, se c'è (decide il DM).
- **Mani d'Arcanista** — puoi sintonizzarti con un oggetto in più del normale (4 invece di 3) e
  ignori i requisiti di classe, specie e incantatore per sintonizzarti. Una volta per riposo lungo
  puoi attivare un oggetto magico con un'azione bonus invece che con un'azione.
- **Vecchie conoscenze** — una volta per avventura, in un luogo qualsiasi (anche su un Piano
  Esterno), conosci qualcuno che può darti un'informazione, un riparo o un favore (decide il DM).

### Argonos — Guerriero (Campione) 10 / Ladro (Furfante) 3
- **Caratteristiche**: For 16, Des 16, Cos 14, Int 13, Sag 13, Car 16.
- **Dalla classe (SRD)**: Recuperare energie, Azione impetuosa, Attacco extra, Critico migliorato,
  Atleta straordinario; Ladro: Attacco furtivo, Azione scaltra, Mani veloci.
- **Equipaggiamento**: scimitarra, pugnali, abiti regali.

**Poteri di Aumyr**
- **Re di Damodar** — a Damodar, con un'azione, chiama 2d4 guardie e un capitano che arrivano entro
  1 minuto. Vantaggio alle prove di Persuasione e Intimidire con marinai e pirati del Mare della
  Notte, che lo riconoscono sempre.
- **Lupo di mare** — velocità di nuoto pari a quella a piedi; su una nave non hai mai svantaggio per
  il mare mosso; competenza doppia con i veicoli acquatici e la navigazione.

### Hakkan III — Bardo (Collegio della Sapienza) 9
- **Caratteristiche**: For 9, Des 12, Cos 12, Int 15, Sag 14, Car 18.
- **Equipaggiamento**: abiti imperiali, sigillo, stocco.

**Poteri di Aumyr**
- **Paranoia imperiale** — non puoi essere sorpreso; vantaggio a Intuizione per capire se qualcuno
  mente; vantaggio ai tiri salvezza contro il veleno (i suoi assaggiatori non dormono mai).
- **Araldo della Luce** — una volta per riposo lungo, con un discorso di 1 minuto, fino a dieci
  alleati che ti sentono ottengono PF temporanei pari al doppio del tuo livello e vantaggio ai tiri
  salvezza contro spaventato per 1 ora.
- Nota per il DM: è sempre scortato (2 cavalieri, un capitano delle guardie, un mago consigliere,
  a volte Mannequin).

### Narak — Druido (Circolo della Terra) 15, Nativo
Sacerdote e profeta dei Nativi, viaggia per il mondo ad avvertire i popoli; vede il Velo, il Piano
Temporale e il Piano delle Ombre.
- **Caratteristiche**: For 10, Des 12, Cos 14, Int 12, Sag 20, Car 14.
- **Dalla classe (SRD)**: Druidico, Ordine primordiale (*Mago*: un trucchetto in più e bonus a
  Arcano/Natura), Forma selvatica, Compagno selvatico, Furia elementale, Rinascita selvatica;
  Circolo della Terra: Aiuto della terra, Incantesimi del circolo, Recupero naturale, Protezione
  della natura, Santuario della natura (liv. 14).
- **Terra del circolo**: *Tropicale* (Inkari: giungle e foresta pluviale).
- **Incantesimi principali** (tutti dalla lista del druido SRD): *Guidance*, *Druidcraft*; *Augury*,
  *Locate Object*, *Pass without Trace*; *Dispel Magic*, *Speak with Plants*; *Divination*,
  *Locate Creature*; *Commune with Nature*, *Scrying*; *Find the Path*, *Transport via Plants*;
  *Plane Shift*, *Mirage Arcane*; *Control Weather* (8°).

**Poteri di Aumyr**
- **Tra i mondi** — vedi nel Piano Etereo e nel Piano delle Ombre fino a 18 m; le creature
  invisibili o eteree entro quella distanza non hanno vantaggio contro di te. Una volta per riposo
  lungo lanci *Etherealness* senza slot (non è un incantesimo da druido: è il suo dono).
- **Eco del Piano Temporale** — una volta per riposo breve, come reazione quando una creatura che
  vedi colpisce o supera un tiro salvezza, la costringi a ritirare il dado (vede già cosa succederà).
- **Profeta** — *Divination* è sempre preparato; una volta per riposo lungo lanci anche *Commune*
  (incantesimo da chierico) senza slot. Le sue visioni contano come informazioni affidabili per la
  Confraternita (narrativo).

### Mannequin — Bardo (Collegio della Sapienza) 12
- **Caratteristiche**: For 8, Des 16, Cos 12, Int 16, Sag 12, Car 20.
- **Incantesimi principali**: *Minor Illusion*, *Disguise Self*, *Silent Image*, *Invisibility*,
  *Major Image*, *Hypnotic Pattern*, *Mislead*, *Programmed Illusion* (6°).

**Poteri di Aumyr**
- **Natura di spirito** — sei un Folletto; non invecchi; resistenza ai danni psichici.
- **Molte maschere** — con un'azione bonus assumi l'aspetto di qualsiasi umanoide di taglia Piccola
  o Media che hai visto, o torni alla tua forma; statistiche invariate. Vantaggio alle prove di
  Inganno per farti passare per qualcun altro.
- **Illusione vivente** — una volta per riposo lungo, come reazione quando vieni colpito, il colpo
  attraversa un'illusione: non subisci danni, diventi invisibile fino all'inizio del tuo prossimo
  turno e ti teletrasporti fino a 9 m in uno spazio che vedi.

### Paartuk il Caduto — Mummy Lord (GS 15)
- Blocco SRD 5.2 così com'è (tana e azioni leggendarie comprese), nome e descrizione dal sito.
- **Re di Thanaros** (potere di Aumyr): nella sua tomba i non morti obbediscono solo a lui; chi lo
  scaccia o lo controlla con la magia fallisce automaticamente mentre è nella tana.

### Personaggi storici (dopo i vivi)
Per flashback, visioni, fantasmi o avventure nel passato.
- **Arak-Thorak — Barbaro (Berserker) 17.** *Cavalcadraghi*: un drago rosso giovane (SRD) è la sua
  cavalcatura e combatte con lui; resistenza ai danni da fuoco; i draghi rossi non lo attaccano
  se non provocati. *Profeta del Grande Padre*: i Nativi alleati entro 9 m hanno vantaggio ai tiri
  salvezza contro spaventato.
- **Beonur — Barbaro (Berserker) 15.** *Unificatore dei clan*: una volta per riposo lungo, quando
  entra in ira, gli alleati entro 9 m ottengono PF temporanei pari al suo livello.
- **Arrus Highpine — Guerriero (Campione) 12.** *Lettore del campo di battaglia*: un numero di volte
  pari al modificatore di Intelligenza per riposo lungo, come reazione impone svantaggio a un
  attacco che vede arrivare. *Filosofo*: maestria in Storia e Intuizione.
- **Arvath Lindale — Ladro (Furfante) 12.** *Esploratore degli Askari*: legge la scrittura degli
  Askari; vantaggio a trovare e disattivare trappole nelle rovine Askari; non si perde mai in un
  dungeon che ha già percorso.
- **Tar-Alund — Druido (Circolo della Terra, Tropicale) 17.** *Veggente cieco*: cieco dalla nascita, immune
  alla condizione accecato, vista cieca 9 m. *Profezia dei Cinque*: narrativo (aggancio per
  campagne).

## Specie: Nativo (proposta)

Oggi la specie "Nativo" nel compendio degli oggetti ha solo taglia Media, velocità 9 m, competenza
in Storia e il tratto *Il Marchio* senza effetti. Dal sito (`society/README.md`): simili agli umani,
tratti olivastri e selvaggi, cranio leggermente allungato; custodi della **Tradizione** (pergamene,
tavole, profezie); curiosi, brillanti, adatti a qualsiasi ruolo, orgogliosi e fedeli; colpiti dal
**Marchio**, una maledizione che rende difficile la sopravvivenza dei neonati e che molti
attribuiscono agli antichi Askari.

Come le specie 2024: **nessun bonus alle caratteristiche**, quattro tratti. **Scelta: Presagio.** La specie esistente
si arricchisce mantenendo il suo ID (chi l'ha già usata la vede aggiornata dopo l'import).

- **Tipo** Umanoide · **Taglia** Media · **Velocità** 9 m · **Lingue**: Comune e **Askarian**.
- **Custode della Tradizione** — competenza in Storia e in un'abilità a scelta tra Intuizione,
  Natura, Religione e Sopravvivenza. Sai leggere le pergamene e le tavole della Tradizione.
- **Eredi degli Antichi** — parli, leggi e scrivi l'**Askarian**, la lingua degli Antichi (gli Askari).
  **C'è già**: la specie la concede oggi con l'effetto "Lingua degli Antichi" (chiave `askari`, la lingua
  esotica che il modulo aggiunge ai mondi dnd5e); qui si aggiunge solo il testo del tratto. Nelle rovine, nei dungeon e nei luoghi antichi
  puoi leggere iscrizioni, avvertimenti e indizi che gli altri non capiscono: un aggancio per il DM.
- **Presagio** — conosci il trucchetto *Guidance*. Dal 3° livello puoi lanciare *Augury* una volta
  per riposo lungo senza slot; dal 5° livello anche *Clairvoyance*, una volta per riposo lungo.
  Caratteristica da incantatore: Saggezza (o Intelligenza, a scelta quando scegli la specie).
  Sono la radice delle profezie dei Nativi (Narak, Tar-Alund).
- **Sopravvissuto al Marchio** (dà meccaniche al tratto *Il Marchio* che c'è già) — chi supera
  l'infanzia è temprato: vantaggio ai tiri salvezza contro le malattie e contro la condizione
  avvelenato. Nelle rovine e nelle tombe Askari alcune protezioni e creature reagiscono al Marchio
  (decide il DM: un aggancio narrativo, non un malus).

*Scartata* (scelta: *Presagio*): **Ingegno dei Nativi** — un talento d'origine SRD
a scelta (Alert, Magic Initiate, Savage Attacker, Skilled), come la versatilità dell'Umano. Più
adatto a Nativi guerrieri ed esploratori, meno ai profeti.

Automazione in Foundry: avanzamenti della specie (abilità a scelta, incantesimi concessi con usi per
riposo lungo), effetto attivo per il vantaggio contro malattie e veleno. Testi EN/FR in
`content/rules/`; il nome e la descrizione della specie restano quelli del sito.

## Come la applico

1. Creo ogni scheda di tipo personaggio nel compendio IT mantenendo l'ID della scheda descrittiva
   attuale (note e link non si rompono), con specie, background e livelli di classe dall'SRD.
2. Scelgo incantesimi, equipaggiamento e caratteristiche come sopra.
3. Creo i poteri di Aumyr come talenti (tipo "Privilegio" con sottotipo Aumyr), con Activities ed
   effetti dove possibile; testi IT nei talenti, EN/FR in `content/rules/`.
4. `npm run pull`, `npm run check`, prova in un mondo dnd5e (tiri, incantesimi, effetti, token).
5. Release.

## Decisioni (01/12/2026)

1. Serenil **non** possiede il Calice di Melian (resta un artefatto da trovare).
2. Serenil è un'**Elfa**.
3. Tar-Alund è un **Druido (Circolo della Terra)** come Narak; per entrambi terra **Tropicale**
   (Inkari: giungle, foresta pluviale, paludi).
4. Personaggi storici: **per ora nessuno**, prima i vivi.
5. Scala dei livelli confermata.
6. Avonder **senza** *Wish*: tra i Segreti magici *Counterspell* e *Legend Lore*.
7. Specie Nativo: **Presagio**; la lingua degli Antichi si chiama **Askarian** (gli Askari sono la
   razza).
