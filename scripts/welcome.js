import { MODULE_ID, LANGUAGES, contentLanguage } from "./settings.js";
import { KINDS, packFor, importContent, importedContent } from "./importer.js";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

/**
 * Welcome window, shown once per world to the GM when no Aumyr content has been imported yet:
 * content language and one-click import. Everything else lives in the Aumyr panel.
 */
export class AumyrWelcome extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "aumyr-welcome",
    tag: "form",
    classes: ["aumyr-welcome"],
    window: { title: "AUMYR.Welcome.Title", icon: "fa-solid fa-book-atlas" },
    position: { width: 520 },
    form: { handler: AumyrWelcome.#onChange, submitOnChange: true, closeOnSubmit: false },
    actions: { import: AumyrWelcome.#onImport, later: AumyrWelcome.#onLater, panel: AumyrWelcome.#onPanel }
  };

  static PARTS = {
    body: { template: `modules/${MODULE_ID}/templates/welcome.hbs` }
  };

  /** Show the window if this world has never seen it and has no Aumyr content */
  static maybeShow() {
    if ( !game.user.isActiveGM ) return;
    if ( game.settings.get(MODULE_ID, "welcomeDone") ) return;
    if ( Object.keys(importedContent()).length ) return;
    new AumyrWelcome().render({ force: true });
  }

  /** @override */
  async _prepareContext() {
    const lang = contentLanguage();
    const kinds = Object.entries(KINDS).filter(([id]) => packFor(id, lang))
      .map(([, k]) => game.i18n.localize(k.label));
    return {
      module: game.modules.get(MODULE_ID),
      languages: Object.entries(LANGUAGES).map(([value, label]) => ({ value, label, selected: value === lang })),
      kinds: kinds.join(" · "),
      hideNextTime: game.settings.get(MODULE_ID, "welcomeDone")
    };
  }

  static async #onChange(event, form, formData) {
    const data = formData.object;
    if ( data.contentLanguage && (data.contentLanguage !== contentLanguage()) ) {
      await game.settings.set(MODULE_ID, "contentLanguage", data.contentLanguage);
    }
    if ( data.hideNextTime !== game.settings.get(MODULE_ID, "welcomeDone") ) {
      await game.settings.set(MODULE_ID, "welcomeDone", data.hideNextTime);
    }
    this.render();
  }

  static async #onImport(event, target) {
    target.disabled = true;
    const lang = contentLanguage();
    const kinds = Object.keys(KINDS).filter(k => packFor(k, lang));
    const n = await importContent(kinds, lang);
    await game.settings.set(MODULE_ID, "welcomeDone", true);
    ui.notifications.info(game.i18n.format("AUMYR.Panel.Import.Done", { count: n }));
    this.close();
  }

  static #onLater() {
    this.close();
  }

  static async #onPanel() {
    this.close();
    game.modules.get(MODULE_ID).api.openPanel();
  }
}
