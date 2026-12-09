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

Codice del modulo / Module code: MIT License

Copyright (c) 2024 Bertolini Marco

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
