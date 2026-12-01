# Proposta: schede 5e dei Personaggi famosi

> **Stato: bozza da approvare.** Correggi pure questo file: basi, GS, tratti, incantesimi.
> Una volta approvata la applico nel compendio IT (`aumyr-npcs-it`) tramite l'API di dnd5e, poi
> `npm run pull`; i testi EN/FR dei tratti originali vanno in `content/rules/`.
> Nomi, descrizioni e immagini restano quelli del sito (`almanac/characters.md`).

## Principi (gli stessi degli oggetti, vedi `proposta-meccaniche-5e.md`)

- **Base SRD 5.2** (compendio `dnd5e.actors24`, regole 2024, CC-BY-4.0): un blocco statistico
  esistente, rinominato, con nome, descrizione e ritratto dal sito. Come Altus (Archmage).
- **Adattamenti originali di Aumyr** dove la base non basta: tratti e azioni con nome e testo
  nostri, incantesimi presi solo dall'SRD 5.2 (`dnd5e.spells24`), GS ricalcolato a occhio con la
  tabella dell'SRD (PF, CA, danni per round, CD).
- **Solo i personaggi che si possono incontrare** hanno una scheda di gioco. Quelli morti o
  scomparsi secoli fa restano schede descrittive (GS 0), salvo dove il sito suggerisce un
  incontro (la tomba di Paartuk).
- **Coppie e gerarchie coerenti**: i Prescelti degli dèi (Altus, Serenil) sono allo stesso livello
  (GS 12); i loro compagni e i sovrani un gradino sotto.

## Riepilogo

| Personaggio | Stato nel sito | Base SRD 5.2 | GS base → proposto | Cosa aggiungere |
|---|---|---|---|---|
| **Altus** | vivo | Archmage | 12 → 12 | fatto (con Vesti della Conoscenza) |
| **Serenil Emuniel** | viva | Archmage, versione divina | 12 → 12 | incantatrice di Saggezza, incantesimi da chierico SRD, attacco radioso |
| **Herras l'Immortale** | vivo | Knight | 3 → 8 | corpo da costrutto, anima indistruttibile, colpo sacro |
| **Avonder** | vivo | Mage | 6 → 6 | sangue di ninfa, incantesimi per studiare gli oggetti |
| **Argonos** | vivo (anziano) | Pirate Captain | 6 → 6 | abilità da re e diplomatico |
| **Hakkan III** | vivo | Noble | 1/8 → 1/2 | paranoia, oratoria; scorta suggerita |
| **Mannequin** | vivo | Doppelganger | 3 → 5 | spirito (tipo Folletto), illusioni innate |
| **Narak** | vivo | Priest | 2 → 7 | divinazione, vista sui piani paralleli |
| **Paartuk il Caduto** | sepolto (tomba mai trovata) | Mummy Lord | 15 → 15 | semidio caduto: boss della tomba |
| Arak-Thorak | sepolto | — | descrittivo | (nella tomba: draghi rossi SRD come guardiani) |
| Arrus Highpine | morto | — | descrittivo | |
| Arvath Lindale | scomparso nel 1566 EC | — | descrittivo | |
| Beonur | morto | — | descrittivo | |
| Tar-Alund | morto (Era Antica) | — | descrittivo | |

## Dettaglio

### Serenil Emuniel – Oracolo di Melian (Archmage divina, GS 12)
Il sito la descrive come Prescelta di Melian (dal 2270 EC), Alta Sacerdotessa, esperta di
incantesimi divini: è la controparte di Altus, Prescelto di Normod.
- Caratteristiche dell'Archmage con **Saggezza 20** e Intelligenza 15 (scambiate); abilità:
  Intuizione, Medicina, Religione, Storia.
- **Incantesimi (Saggezza)**, tutti SRD 5.2: a volontà *Light*, *Thaumaturgy*, *Spare the Dying*;
  2/giorno *Cure Wounds*, *Guiding Bolt*, *Revivify*, *Spirit Guardians*; 1/giorno *Divination*,
  *Commune*, *Mass Cure Wounds*, *Heal*, *Raise Dead*.
- **Luce di Melian** (al posto di Arcane Burst): attacco a distanza con danni radiosi invece che
  di forza; stessi numeri.
- **Benedizione della Prescelta** (al posto di Protective Magic, testo nostro): reazione, quando
  un alleato entro 9 m fallisce un tiro salvezza può ritirarlo.
- Resistenza alla magia come l'Archmage.

### Herras l'Immortale – il paladino costrutto (Knight potenziato, GS 8)
Sito: corpo costrutto di complessità eccezionale, immune al controllo mentale, anima che non può
essere distrutta, forse un paladino, protettore di Serenil.
- Tipo **Costrutto**; PF ~150; CA 18 (armatura completa + scudo).
- Immunità: veleno; condizioni affascinato, spaventato, avvelenato, indebolimento. Non respira,
  non mangia, non dorme.
- **Anima immortale** (testo nostro): se scende a 0 PF il corpo si spegne; l'anima si risveglia
  in 1d10 giorni in un corpo riparato, salvo che non venga distrutto con un rituale (decide il DM).
- **Multiattacco** (3 attacchi), **Colpo sacro** (1/turno, +2d8 radiosi), **Parata** e
  **Guardiano** (reazione: subisce lui l'attacco diretto a Serenil o a un alleato adiacente).

### Avonder – Adepto di Gnosis (Mage, GS 6)
Sito: umano, sangue di uno stregone e di una ninfa dei boschi; studia e cataloga oggetti magici.
- Mage SRD 5.2 così com'è, con incantesimi rivisti verso lo studio: aggiunge *Identify* e
  *Legend Lore* (1/giorno), toglie qualcosa di offensivo per restare GS 6.
- **Sangue di ninfa** (testo nostro): vantaggio ai tiri salvezza contro l'affascinamento; la magia
  non può addormentarlo; parla Silvano.
- Ritratto: quello del sito. (Il bot Avonder è un'altra storia, vedi più avanti.)

### Argonos – Re di Damodar (Pirate Captain, GS 6)
Sito: nobile, valoroso guerriero, forse ex pirata, oggi re anziano del più grande porto.
- Pirate Captain SRD 5.2 (la base racconta già il suo passato).
- Abilità in più: Intuizione, Persuasione, Storia. **Re di Damodar** (testo nostro, narrativo):
  in città può chiamare 2d4 guardie e un Guard Captain in 1 minuto.

### Hakkan III – Imperatore di Gwaldur (Noble, GS 1/2)
Sito: stratega, diplomatico, grande oratore, paranoico, sempre scortato da consiglieri potenti.
- Noble SRD 5.2 con PF e abilità alzati (Inganno, Intuizione, Persuasione, Storia).
- **Paranoia** (testo nostro): non può essere sorpreso; vantaggio a Intuizione per scoprire bugie.
- **Oratore imperiale** (azione, 1/giorno): gli alleati che lo sentono ottengono PF temporanei.
- Nota per il DM nella descrizione: scorta tipica (Guard Captain, 2 Knight, un Mage come
  consigliere; a volte Mannequin).

### Mannequin – lo spirito dalle molte maschere (Doppelganger, GS 5)
Sito: potente spirito mutaforma, buffone di corte e consigliere dell'imperatore, forse
un'illusione permanente.
- Doppelganger SRD 5.2 (mutaforma, legge i pensieri) con tipo **Folletto** invece di Mostruosità.
- **Incantesimi innati** (Carisma, SRD): a volontà *Minor Illusion*, *Disguise Self*; 1/giorno
  *Major Image*, *Invisibility*, *Suggestion*. Questi lo portano a GS 5.

### Narak – il profeta dei Nativi (Priest potenziato, GS 7)
Sito: sacerdote, profeta, potente divinatore, vede il Velo, il Piano Temporale e il Piano delle
Ombre come se fosse in tutti.
- Priest SRD 5.2 con Saggezza 20, PF ~100 e incantesimi di divinazione SRD: *Augury*,
  *Clairvoyance*, *Divination*, *Commune*, *See Invisibility*, *Scrying* (1/giorno ciascuno).
- **Tra i mondi** (testo nostro): vede nel Piano Etereo e nel Piano delle Ombre fino a 18 m;
  non può essere sorpreso; 1/giorno può passare al Piano Etereo come *Etherealness*.

### Paartuk il Caduto – il semidio della tomba (Mummy Lord, GS 15)
Sito: antico semidio sovrano di Thanaros; dungeon mortali proteggono la tomba; nessuna
spedizione è tornata.
- Mummy Lord SRD 5.2 così com'è (tana e azioni leggendarie comprese): è già un sovrano non morto
  nella sua tomba. Nome e descrizione dal sito.

## Ordine di lavoro

1. **Tu** correggi questo file (basi, GS, tratti, chi resta descrittivo).
2. **Io** creo le schede nel compendio IT in Foundry partendo dai blocchi `actors24`
   (per le schede descrittive esistenti mantengo l'ID, così note e link non si rompono),
   aggiungo tratti e incantesimi, verifico GS e tiri sulla scheda.
3. `npm run pull` → `src/dnd5e/npcs`; testi dei tratti originali in EN/FR in `content/rules/`.
4. `npm run check` e prova in un mondo dnd5e (import, tiri, incantesimi, token).
5. Release come al solito.

## Domande aperte

- Serenil possiede il **Calice di Melian**? Il sito non lo dice: se sì, lo metto nel suo inventario
  come le Vesti della Conoscenza per Altus.
- Herras a GS 8 o più vicino a Serenil (GS 10–11)?
- Le **Figure storiche** (Ajani, Aktaros, …) per ora restano descrittive: si valutano dopo.
