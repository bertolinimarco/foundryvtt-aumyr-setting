export const MODULE_ID = "aumyr";

/** Content languages shipped with the module (compendiums aumyr-<kind>-<lang>) */
export const LANGUAGES = { it: "Italiano", en: "English", fr: "Français" };

export function registerSettings() {
  const rerender = () => ui.compendium?.render();
  game.settings.register(MODULE_ID, "contentLanguage", {
    scope: "world",
    config: false,
    type: String,
    choices: LANGUAGES,
    default: "en",
    onChange: rerender
  });
  // Welcome window: shown once per world (until content is imported or the GM hides it)
  game.settings.register(MODULE_ID, "welcomeDone", {
    scope: "world",
    config: false,
    type: Boolean,
    default: false
  });
  game.settings.register(MODULE_ID, "hideOtherLanguages", {
    scope: "world",
    config: false,
    type: Boolean,
    default: true,
    onChange: rerender
  });
}

/** Language of the Aumyr contents for this world (independent from the interface language) */
export const contentLanguage = () => game.settings.get(MODULE_ID, "contentLanguage");

/** First launch: the GM's interface language becomes the content language, if available */
export async function initDefaultLanguage() {
  if ( !game.user.isActiveGM ) return;
  const key = `${MODULE_ID}.contentLanguage`;
  const stored = game.settings.storage.get("world").find(s => s.key === key);
  if ( stored ) return;
  const lang = game.i18n.lang in LANGUAGES ? game.i18n.lang : "en";
  await game.settings.set(MODULE_ID, "contentLanguage", lang);
}

/** Language of a compendium of this module, or null if it is the same for every language */
export const packLanguage = pack => pack.metadata.flags?.aumyr?.lang ?? null;
