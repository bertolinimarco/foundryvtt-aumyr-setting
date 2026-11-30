import { MODULE_ID, LANGUAGES, contentLanguage } from "./settings.js";
import { KINDS, packFor, importContent, importedContent, switchLanguage } from "./importer.js";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

/** Aumyr control panel: content language, compendium visibility, import into the world. */
export class AumyrPanel extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "aumyr-panel",
    tag: "form",
    classes: ["aumyr-panel"],
    window: { title: "AUMYR.Panel.Title", icon: "fa-solid fa-book-atlas", contentClasses: ["standard-form"] },
    position: { width: 540 },
    form: { handler: AumyrPanel.#onChange, submitOnChange: true, closeOnSubmit: false },
    actions: { import: AumyrPanel.#onImport, switch: AumyrPanel.#onSwitch }
  };

  static PARTS = {
    body: { template: `modules/${MODULE_ID}/templates/panel.hbs`, scrollable: [""] }
  };

  /** Kinds ticked for import, kept across re-renders */
  #selected = new Set(["lore", "maps", "cards"]);

  /** @override */
  async _prepareContext() {
    const lang = contentLanguage();
    const imported = importedContent();
    const kinds = await Promise.all(Object.entries(KINDS).map(async ([id, k]) => {
      const pack = packFor(id, lang);
      const index = await pack?.getIndex();
      return { id, label: game.i18n.localize(k.label), available: !!pack, checked: !!pack && this.#selected.has(id),
        count: index?.size ?? 0 };
    }));
    const importedRows = Object.entries(imported).map(([l, c]) => ({
      lang: l, label: LANGUAGES[l] ?? l, lore: c.lore, maps: c.maps, cards: c.cards, items: c.items, npcs: c.npcs, current: l === lang
    }));
    return {
      module: game.modules.get(MODULE_ID),
      languages: Object.entries(LANGUAGES).map(([value, label]) => ({ value, label, selected: value === lang })),
      languageLabel: LANGUAGES[lang],
      hideOtherLanguages: game.settings.get(MODULE_ID, "hideOtherLanguages"),
      kinds,
      imported: importedRows,
      needsSwitch: importedRows.some(r => !r.current),
      interfaceLanguage: game.i18n.lang
    };
  }

  /** Settings are saved as soon as they change */
  static async #onChange(event, form, formData) {
    const data = formData.object;
    for ( const id of Object.keys(KINDS) ) {
      if ( data[`kind.${id}`] ) this.#selected.add(id);
      else this.#selected.delete(id);
    }
    if ( data.contentLanguage !== contentLanguage() ) await game.settings.set(MODULE_ID, "contentLanguage", data.contentLanguage);
    if ( data.hideOtherLanguages !== game.settings.get(MODULE_ID, "hideOtherLanguages") ) {
      await game.settings.set(MODULE_ID, "hideOtherLanguages", data.hideOtherLanguages);
    }
    this.render();
  }

  static async #onImport() {
    const kinds = [...this.#selected].filter(k => packFor(k, contentLanguage()));
    if ( !kinds.length ) return ui.notifications.warn("AUMYR.Panel.Import.Nothing", { localize: true });
    const ok = await foundry.applications.api.DialogV2.confirm({
      window: { title: "AUMYR.Panel.Import.Title" },
      content: `<p>${game.i18n.format("AUMYR.Panel.Import.Confirm", { language: LANGUAGES[contentLanguage()] })}</p>`
    });
    if ( !ok ) return;
    const n = await importContent(kinds, contentLanguage());
    ui.notifications.info(game.i18n.format("AUMYR.Panel.Import.Done", { count: n }));
    this.render();
  }

  static async #onSwitch() {
    const lang = contentLanguage();
    const ok = await foundry.applications.api.DialogV2.confirm({
      window: { title: "AUMYR.Panel.Switch.Title" },
      content: `<p>${game.i18n.format("AUMYR.Panel.Switch.Confirm", { language: LANGUAGES[lang] })}</p>`
    });
    if ( !ok ) return;
    const n = await switchLanguage(lang);
    ui.notifications.info(game.i18n.format("AUMYR.Panel.Switch.Done", { count: n, language: LANGUAGES[lang] }));
    this.render();
  }
}
