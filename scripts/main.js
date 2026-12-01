import { MODULE_ID, registerSettings, initDefaultLanguage, contentLanguage, packLanguage } from "./settings.js";
import { AumyrPanel } from "./panel.js";
import { AumyrJournalSheet } from "./sheet.js";
import { AumyrWelcome } from "./welcome.js";
import { importContent, switchLanguage } from "./importer.js";
import { registerCardAnnouncements } from "./cards.js";

Hooks.once("init", () => {
  registerSettings();
  registerLanguages();
  registerCardAnnouncements();
  game.settings.registerMenu(MODULE_ID, "panel", {
    name: "AUMYR.Panel.Title",
    label: "AUMYR.Panel.Open",
    hint: "AUMYR.Panel.Hint",
    icon: "fa-solid fa-book-atlas",
    type: AumyrPanel,
    restricted: true
  });
  foundry.applications.apps.DocumentSheetConfig.registerSheet(JournalEntry, MODULE_ID, AumyrJournalSheet, {
    label: "AUMYR.Sheet.Label",
    makeDefault: false
  });
  game.modules.get(MODULE_ID).api = {
    openPanel: () => new AumyrPanel().render({ force: true }),
    openWelcome: () => new AumyrWelcome().render({ force: true }),
    importContent,
    switchLanguage
  };
});

Hooks.once("ready", async () => {
  await initDefaultLanguage();
  AumyrWelcome.maybeShow();
});

/** Compendium sidebar: hide the compendiums of the other content languages, add the panel button */
Hooks.on("renderCompendiumDirectory", (app, html) => {
  const hide = game.settings.get(MODULE_ID, "hideOtherLanguages");
  const lang = contentLanguage();
  for ( const el of html.querySelectorAll("[data-pack]") ) {
    const pack = game.packs.get(el.dataset.pack);
    if ( pack?.metadata.packageName !== MODULE_ID ) continue;
    const packLang = packLanguage(pack);
    // A class, not style.display: the sidebar search filter rewrites inline display after render
    el.classList.toggle("aumyr-hidden-pack", hide && !!packLang && (packLang !== lang));
  }
  if ( game.user.isGM && !html.querySelector(".aumyr-open-panel") ) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "aumyr-open-panel";
    button.innerHTML = `<i class="fa-solid fa-book-atlas"></i> ${game.i18n.localize("AUMYR.Panel.Title")}`;
    button.addEventListener("click", () => new AumyrPanel().render({ force: true }));
    (html.querySelector(".directory-footer") ?? html.querySelector(".directory-header") ?? html).append(button);
  }
});

/** Aumyr languages for dnd5e worlds: Askarian, the language of the Ancients (exotic; key "askari" kept for existing actors) */
function registerLanguages() {
  const exotic = CONFIG.DND5E?.languages?.exotic;
  if ( !exotic ) return;
  exotic.children ??= {};
  exotic.children.askari = "AUMYR.Languages.Askari";
}
