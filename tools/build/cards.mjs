/** Card decks per language (content/cards.yml): Foundry "Cards" documents built from the website. */
import * as C from "./config.mjs";
import { parseMarkdown, pageMarkdown } from "./parse.mjs";

const STATS = { _stats: { coreVersion: "14.371", systemId: null, systemVersion: null } };

/** Same node in a translation, if the translated file has the same shape around it */
function localNode(refTree, tree, p) {
  if ( !tree || tree.children.length !== refTree.children.length ) return null;
  const h2 = tree.children[p[0]];
  if ( p.length === 1 ) return h2;
  if ( h2.children.length !== refTree.children[p[0]].children.length ) return null;
  return h2.children[p[1]];
}

function firstImage(node) {
  for ( const line of node.body ) {
    const m = line.match(/!\[[^\]]*\]\((\/images\/[^)\s]+)\)/);
    if ( m ) return m[1];
  }
  return null;
}

/**
 * @returns {Promise<{docs:object[], cards:number, translated:number, fallback:string[]}>}
 */
export async function buildDecks({ config, lang, read, renderer, id, asset, warn }) {
  const result = { docs: [], cards: 0, translated: 0, fallback: [] };
  for ( const deck of config.decks ) {
    const ref = parseMarkdown((await read(C.REFERENCE, deck.source)) ?? "");
    const loc = lang === C.REFERENCE ? ref : parseMarkdown((await read(lang, deck.source)) ?? "");
    const render = renderer(deck.source);
    const deckId = id(`cards:${deck.key}`);
    const back = deck.back ? `modules/${C.MODULE_ID}/${deck.back}` : null;

    // Deck description: text of the "## " sections that are not card lists
    const intro = ref.children.map((h2, i) => [h2, i]).filter(([h2]) => !h2.children.length || h2.body.some(l => l.trim()));
    const description = intro.map(([, i]) => {
      const tree = localNode(ref, loc, [i]) ? loc : ref;
      return render.render(pageMarkdown(tree, { main: [i], parts: [{ path: [i], deep: false, heading: true }] }));
    }).join("\n");

    const cards = [];
    ref.children.forEach((h2, i) => h2.children.forEach((h3, j) => {
      const node = localNode(ref, loc, [i, j]);
      const used = node ?? h3;
      const value = Number(h3.text.match(/^\s*(\d+)/)?.[1] ?? cards.length + 1);
      const cardId = id(`cards:${deck.key}#${value}`);
      const image = firstImage(h3);
      const img = image ? asset(image) : null;
      const tree = node ? loc : ref;
      // The picture is the card face: keep only the text in the card
      const text = render.render(pageMarkdown(tree, { main: [i, j], parts: [{ path: [i, j], deep: true, heading: false }] }))
        .replace(/<p><img[^>]*><\/p>\s*/g, "");
      if ( node || lang === C.REFERENCE ) result.translated++;
      else result.fallback.push(h3.text);
      cards.push({
        _id: cardId, name: used.text, type: "base", description: text, suit: "", value,
        back: { name: "", text: "", img: back }, faces: [{ name: used.text, text, img }], face: 0,
        drawn: false, origin: null, width: 2, height: 2, rotation: 0, sort: value * 100, system: {}, flags: {},
        ...STATS, _key: `!cards.cards!${deckId}.${cardId}`
      });
    }));
    if ( !cards.length ) warn(`${deck.source}: no cards found`);
    result.cards += cards.length;
    result.docs.push({
      _id: deckId, name: loc.text || ref.text, type: "deck", description, img: cards[0]?.faces[0].img ?? back,
      system: {}, cards, width: 2, height: 2, rotation: 0, displayCount: true, folder: null, sort: 0,
      ownership: { default: 0 }, flags: { [C.MODULE_ID]: { lang: lang.lang, source: deck.source } },
      ...STATS, _key: `!cards!${deckId}`
    });
  }
  return result;
}
