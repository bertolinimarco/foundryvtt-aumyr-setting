/**
 * foundryvtt-aumyr-it 1.1.x – last releases of the v1 package.
 * Tells the GM that Aumyr now lives in the "Aumyr" package (id: aumyr). Shown once per user.
 */
const ID = "foundryvtt-aumyr-it";

Hooks.once("init", () => {
  game.settings.register(ID, "noticeSeen", { scope: "client", config: false, type: Boolean, default: false });
});

Hooks.once("ready", async () => {
  if ( !game.user.isGM || game.settings.get(ID, "noticeSeen") ) return;
  const italian = game.i18n.lang === "it";
  const content = italian
    ? `<p><strong>Aumyr ora si chiama semplicemente <em>Aumyr</em>.</strong> Questo è il vecchio pacchetto (<code>${ID}</code>) e non riceverà più aggiornamenti.</p>
       <p>L'ambientazione continua nel pacchetto <strong>Aumyr</strong> (id <code>aumyr</code>): tutta aggiornata, in italiano, inglese e francese, per Foundry 14 e qualsiasi sistema di gioco, con diari e mappe da importare nel mondo in un clic.</p>
       <p>Installalo da <em>Moduli aggiuntivi → Installa modulo</em> cercando <strong>Aumyr</strong>. I contenuti già importati nei tuoi mondi restano dove sono.</p>`
    : `<p><strong>Aumyr is now simply called <em>Aumyr</em>.</strong> This is the old package (<code>${ID}</code>) and it will not be updated anymore.</p>
       <p>The setting continues in the <strong>Aumyr</strong> package (id <code>aumyr</code>): fully updated, in Italian, English and French, for Foundry 14 and any game system, with journals and maps to import into your world in one click.</p>
       <p>Install it from <em>Add-on Modules → Install Module</em> searching for <strong>Aumyr</strong>. Contents already imported in your worlds stay where they are.</p>`;
  await foundry.applications.api.DialogV2.prompt({
    window: { title: "Aumyr", icon: "fa-solid fa-book-atlas" },
    content,
    ok: { label: italian ? "Ho capito" : "Got it" },
    rejectClose: false
  });
  await game.settings.set(ID, "noticeSeen", true);
});
