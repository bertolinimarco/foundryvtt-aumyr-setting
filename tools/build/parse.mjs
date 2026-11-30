/**
 * Markdown → heading tree → page plan.
 *
 * Only "#", "##" and "###" split the document; deeper headings stay in the body.
 * The plan is computed on the reference language and applied by position to the
 * others, so translations only need the same heading shape.
 */

const HEADING = /^(#{1,6})[ \t]+(.*?)\s*$/; // CommonMark: only space or tab after the #
const ANCHOR = /\s*\{#([\w-]+)\}\s*$/;

/**
 * @typedef {object} MdNode
 * @property {number} level       1-3 (0 for the virtual root)
 * @property {string} text        heading text without explicit anchor
 * @property {string|null} anchor explicit {#anchor}, if any
 * @property {string[]} body      lines until the next splitting heading
 * @property {MdNode[]} children
 */

/** @returns {MdNode} the H1 node (or a virtual root if the file has none) */
export function parseMarkdown(source) {
  const root = { level: 0, text: "", anchor: null, body: [], children: [] };
  const stack = [root];
  let fence = false;
  // YAML front matter used by VuePress ("---\nlang: it-IT\n---"): metadata, not content
  const text = source.replace(/\r\n?/g, "\n").replace(/^---\n[\s\S]*?\n---\n/, "");
  for ( const line of text.split("\n") ) {
    if ( /^\s*(```|~~~)/.test(line) ) fence = !fence;
    const m = !fence && line.match(HEADING);
    if ( m && m[1].length <= 3 ) {
      const level = m[1].length;
      let text = m[2];
      const a = text.match(ANCHOR);
      if ( a ) text = text.replace(ANCHOR, "");
      const node = { level, text: text.trim(), anchor: a?.[1] ?? null, body: [], children: [] };
      node.body.push(...takeLeadingImage(stack.at(-1).body, node.text));
      while ( stack.at(-1).level >= level ) stack.pop();
      stack.at(-1).children.push(node);
      stack.push(node);
    }
    else stack.at(-1).body.push(line);
  }
  const h1 = root.children.length === 1 && root.children[0].level === 1 ? root.children[0] : null;
  if ( h1 ) h1.body = [...root.body, ...h1.body];
  return h1 ?? root;
}


const simplify = s => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/**
 * The almanac puts a section's picture right before its heading ("![Avonder](…)" then "### Avonder").
 * When the last thing before a heading is an image whose alt text names that heading, it belongs
 * to the new section: remove it from the previous body and return it.
 */
function takeLeadingImage(body, heading) {
  let end = body.length;
  while ( end > 0 && !body[end - 1].trim() ) end--;
  const m = end > 0 && body[end - 1].match(/^\s*!\[([^\]]*)\]\([^)]+\)\s*$/);
  if ( !m ) return [];
  const alt = simplify(m[1]);
  const title = simplify(heading);
  if ( !alt || !(title === alt || title.startsWith(`${alt} `)) ) return [];
  const image = body[end - 1];
  body.splice(end - 1);
  return [image, ""];
}

/** True if there is text before the first sub-heading (#### and deeper) */
const hasText = lines => {
  for ( const l of lines ) {
    if ( /^#{4,6}[ \t]/.test(l) ) return false;
    if ( l.trim() ) return true;
  }
  return false;
};

/**
 * @typedef {object} PagePlan
 * @property {number[]} main          path (child indices) of the node that names the page
 * @property {Part[]} parts           nodes rendered inside the page, in order
 * @property {number|null} category   index of the h2 used as category
 * @typedef {{path:number[], deep:boolean, heading:boolean}} Part
 */

/**
 * Turn the per-file options (headings of the reference language) into positions, so the same
 * options can be applied to every translation: { pages, inline, single, exclude } → Set of "i" / "i.j"
 */
export function resolveOptions(tree, cfg = {}) {
  const out = { whole: !!cfg.whole, split: !!cfg.split };
  for ( const kind of ["pages", "inline", "single", "exclude"] ) {
    const wanted = new Set(cfg[kind] ?? []);
    const found = new Set();
    tree.children.forEach((h2, i) => {
      if ( wanted.has(h2.text) ) found.add(`${i}`);
      h2.children.forEach((h3, j) => { if ( wanted.has(h3.text) ) found.add(`${i}.${j}`); });
    });
    out[kind] = found;
  }
  return out;
}

/** Build the page plan for one file, with options from resolveOptions() */
export function planPages(tree, opts = {}) {
  const match = (kind, path) => opts[kind]?.has(path.join(".")) ?? false;
  const intro = { main: [], parts: [{ path: [], deep: false, heading: false }], category: null };
  const pages = [intro];
  if ( opts.whole ) {
    intro.parts[0].deep = true;
    return { pages, categories: [] };
  }
  const categories = [];
  tree.children.forEach((h2, i) => {
    if ( match("exclude", [i]) ) return;
    if ( opts.split ) {
      pages.push({ main: [i], parts: [{ path: [i], deep: true, heading: false }], category: null });
      return;
    }
    if ( match("pages", [i]) ) {
      pages.push({ main: [i], parts: [{ path: [i], deep: true, heading: false }], category: null });
      return;
    }
    if ( !h2.children.length ) {
      intro.parts.push({ path: [i], deep: true, heading: true });
      return;
    }
    if ( match("single", [i]) ) {
      pages.push({ main: [i], parts: [{ path: [i], deep: true, heading: false }], category: null });
      return;
    }
    if ( match("inline", [i]) ) {
      intro.parts.push({ path: [i], deep: false, heading: true });
      h2.children.forEach((h3, j) => {
        if ( match("pages", [i, j]) ) pages.push({ main: [i, j], parts: [{ path: [i, j], deep: true, heading: false }], category: null });
        else intro.parts.push({ path: [i, j], deep: true, heading: true });
      });
      return;
    }
    // Category: one page per h3; h3 without own text are appended to the previous page
    categories.push(i);
    let current = null;
    h2.children.forEach((h3, j) => {
      if ( current && !hasText(h3.body) ) {
        current.parts.push({ path: [i, j], deep: true, heading: true });
        return;
      }
      current = { main: [i, j], parts: [{ path: [i, j], deep: true, heading: false }], category: i };
      pages.push(current);
    });
    // Text written directly under the category heading goes to the first page of the category
    if ( hasText(h2.body) ) pages.find(p => p.category === i)?.parts.unshift({ path: [i], deep: false, heading: false });
  });
  return { pages, categories };
}

/**
 * Match the pages of a translation with the pages of the reference language.
 * Pages are compared group by group (a group is everything under one "##"), so a missing or
 * extra section only affects its own group.
 * @returns {{map:number[], groups:string[]}} map[i] = translated page index or -1 (use reference);
 *          groups = reference headings of the groups that could not be aligned
 */
export function alignPages(refTree, refPlan, tree, plan) {
  const map = refPlan.pages.map(() => -1);
  if ( refTree.children.length !== tree.children.length ) return { map, groups: ["(whole file: different number of ## sections)"] };
  const groupOf = page => page.main.length ? page.main[0] : "intro";
  const byGroup = pages => pages.reduce((m, page, i) => m.set(groupOf(page), [...(m.get(groupOf(page)) ?? []), i]), new Map());
  const ref = byGroup(refPlan.pages);
  const loc = byGroup(plan.pages);
  const groups = [];
  for ( const [g, refIdx] of ref ) {
    const locIdx = loc.get(g) ?? [];
    if ( locIdx.length !== refIdx.length ) {
      groups.push(g === "intro" ? refTree.text : refTree.children[g].text);
      continue;
    }
    refIdx.forEach((r, k) => { map[r] = locIdx[k]; });
  }
  return { map, groups };
}

export const nodeAt = (tree, path) => path.reduce((n, i) => n.children[i], tree);

/** Shift headings inside body lines so that a node rendered at `level` keeps its relative depth */
function shiftBody(lines, node, level) {
  return lines.map(l => l.replace(/^(#{4,6})([ \t])/, (_, h, s) => "#".repeat(Math.min(6, level + h.length - node.level)) + s));
}

/** Markdown for one page of `tree`, following a plan computed on the reference language */
export function pageMarkdown(tree, page) {
  const out = [];
  const render = (node, level, heading, deep) => {
    if ( heading ) out.push(`${"#".repeat(Math.min(6, level))} ${node.text}${node.anchor ? ` {#${node.anchor}}` : ""}`, "");
    out.push(...shiftBody(node.body, node, level));
    if ( deep ) for ( const c of node.children ) render(c, level + 1, true, true);
  };
  const mainLevel = nodeAt(tree, page.main).level;
  for ( const part of page.parts ) {
    const node = nodeAt(tree, part.path);
    // The page title is level 1: parts at the same depth as the main node become level 2
    const level = part.heading ? Math.max(2, node.level - mainLevel + 1) : 1;
    render(node, level, part.heading, part.deep);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
