const { JournalEntrySheet } = foundry.applications.sheets.journal;

/**
 * Journal sheet used by the Aumyr compendiums (flags.core.sheetClass set by the build).
 * Same behaviour as the core sheet, with the Aumyr look (styles/aumyr.css).
 */
export class AumyrJournalSheet extends JournalEntrySheet {
  static DEFAULT_OPTIONS = {
    classes: ["aumyr-journal"]
  };
}
