import { MODULE_ID } from "./settings.js";

/**
 * Cards drawn from an Aumyr deck (e.g. Le Figure) are announced in chat:
 * everyone sees the picture and the name, the GM also gets the text and the effects, whispered,
 * so they can decide when to reveal them (as the almanac suggests for the Figures).
 */
export function registerCardAnnouncements() {
  Hooks.on("passCards", (origin, destination, { toCreate }) => {
    if ( !origin.getFlag(MODULE_ID, "source") || !toCreate?.length ) return;
    // The hook runs before the cards move: announce them right after
    setTimeout(() => announce(origin, toCreate), 0);
  });
}

async function announce(deck, cards) {
  const gms = ChatMessage.getWhisperRecipients("GM").map(u => u.id);
  for ( const card of cards ) {
    const face = card.faces?.[card.face ?? 0] ?? card.faces?.[0] ?? {};
    const name = foundry.utils.escapeHTML(card.name);
    const deckName = foundry.utils.escapeHTML(deck.name);
    await ChatMessage.implementation.create({
      speaker: ChatMessage.getSpeaker(),
      content: `<div class="aumyr-card-chat"><img src="${face.img}" alt="${name}"><h3>${name}</h3><p class="aumyr-card-deck">${deckName}</p></div>`
    });
    if ( !gms.length ) continue;
    await ChatMessage.implementation.create({
      speaker: { alias: deck.name },
      whisper: gms,
      content: `<div class="aumyr-card-chat aumyr-card-gm"><h3>${name}</h3>${face.text || card.description || ""}</div>`
    });
  }
}
