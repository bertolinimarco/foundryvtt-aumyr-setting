<img src="https://raw.githubusercontent.com/bertolinimarco/foundryvtt-aumyr-setting/main/cover.webp">

# Aumyr – Foundry VTT

Modulo ufficiale dell'ambientazione fantasy [Aumyr](https://www.aumyr.world) per Foundry VTT 14+,
in **italiano, inglese e francese**, utilizzabile con **qualsiasi sistema di gioco**.

Official module of the [Aumyr](https://www.aumyr.world) fantasy setting for Foundry VTT 14+,
in **Italian, English and French**, for **any game system**.

## Contenuti / Contents

- 17 regioni con capitali, città e luoghi; divinità, società e organizzazioni, cronologia e multiverso.
- Mappe del mondo e delle città, con note collegate a ogni luogo.
- Oggetti e personaggi per D&D 5e (solo nei mondi dnd5e).
- **Pannello Aumyr**: scegli la lingua dei contenuti indipendentemente da quella di Foundry e importa tutto nel mondo in un clic.

## Installazione / Installation

In Foundry: *Add-on Modules → Install Module*, search for **Aumyr**. Or paste the manifest URL:

```text
https://github.com/bertolinimarco/foundryvtt-aumyr-setting/releases/latest/download/module.json
```

> Il vecchio pacchetto `foundryvtt-aumyr-it` è stato sostituito da `aumyr` (vedi [legacy/README.md](legacy/README.md)).

## Sviluppo / Development

I diari sono generati dal Markdown del sito [aumyr-rpg-setting](https://github.com/bertolinimarco/aumyr-rpg-setting).
Flussi di lavoro e comandi: [CLAUDE.md](CLAUDE.md).

```bash
npm ci
npm run check   # validate contents and translations
npm run build   # build compendiums into dist/
```

## Crediti / Credits

Marco Bertolini (Discord: devberto). Font Asul by Mariela Monsalve (SIL Open Font License).

## Licenza / License

Testi e mappe dell'ambientazione / Setting texts and maps: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), Marco Bertolini ([aumyr.world](https://www.aumyr.world)).

Oggetti e PNG per la quinta edizione / Fifth edition items and NPCs (5E compatible):

> This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.

Codice del modulo / Module code: MIT License. Testo completo e crediti / Full text and credits: [LICENSE.md](LICENSE.md).
