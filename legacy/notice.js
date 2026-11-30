/**
 * foundryvtt-aumyr-it 1.1.0 – last release of the v1 package.
 * Tells the GM that the module has been replaced by "Aumyr" (id: aumyr). Shown once per user.
 */
const ID = "foundryvtt-aumyr-it";

Hooks.once("init", () => {
  game.settings.register(ID, "noticeSeen", { scope: "client", config: false, type: Boolean, default: false });
});

Hooks.once("ready", async () => {
  if ( !game.user.isGM || game.settings.get(ID, "noticeSeen") ) return;
  const italian = game.i18n.lang === "it";
  const content = italian
    ? `<p><strong>Aumyr ha un nuovo modulo.</strong> Questo pacchetto (<code>${ID}</code>) non riceverà più aggiornamenti.</p>
       <p>Il nuovo modulo <strong>Aumyr</strong> (id <code>aumyr</code>) contiene tutta l'ambientazione aggiornata, in italiano, inglese e francese, funziona con Foundry 14 e con qualsiasi sistema di gioco, e importa diari e mappe nel mondo in un clic.</p>
       <p>Installalo da <em>Moduli aggiuntivi → Installa modulo</em> cercando <strong>Aumyr</strong>. I contenuti già importati nei tuoi mondi restano dove sono.</p>`
    : `<p><strong>Aumyr has a new module.</strong> This package (<code>${ID}</code>) will not be updated anymore.</p>
       <p>The new <strong>Aumyr</strong> module (id <code>aumyr</code>) has the whole updated setting in Italian, English and French, works with Foundry 14 and any game system, and imports journals and maps into your world in one click.</p>
       <p>Install it from <em>Add-on Modules → Install Module</em> searching for <strong>Aumyr</strong>. Contents already imported in your worlds stay where they are.</p>`;
  await foundry.applications.api.DialogV2.prompt({
    window: { title: "Aumyr", icon: "fa-solid fa-book-atlas" },
    content,
    ok: { label: italian ? "Ho capito" : "Got it" },
    rejectClose: false
  });
  await game.settings.set(ID, "noticeSeen", true);
});
