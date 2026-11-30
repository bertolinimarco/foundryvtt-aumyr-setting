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
  for (const line of source.replace(/\r\n?/g, "\n").split("\n")) {
    if ( /^\s*(```|~~~)/.test(line) ) fence = !fence;
    const m = !fence && line.match(HEADING);
    if ( m && m[1].length <= 3 ) {
      const level = m[1].length;
      let text = m[2];
      const a = text.match(ANCHOR);
      if ( a ) text = text.replace(ANCHOR, "");
      const node = { level, text: text.trim(), anchor: a?.[1] ?? null, body: [], children: [] };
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

/** Heading shape used to align translations: [[h3 count of each h2]] */
export const shapeOf = node => node.children.map(c => c.children.map(cc => cc.children.length));
export const sameShape = (a, b) => JSON.stringify(shapeOf(a)) === JSON.stringify(shapeOf(b));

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

/** Build the page plan for one file. Options reference reference-language headings. */
export function planPages(tree, opts = {}) {
  const match = (list, node) => (list ?? []).includes(node.text);
  const intro = { main: [], parts: [{ path: [], deep: false, heading: false }], category: null };
  const pages = [intro];
  if ( opts.whole ) {
    intro.parts[0].deep = true;
    return { pages, categories: [] };
  }
  const categories = [];
  tree.children.forEach((h2, i) => {
    if ( match(opts.exclude, h2) ) return;
    if ( match(opts.pages, h2) ) {
      pages.push({ main: [i], parts: [{ path: [i], deep: true, heading: false }], category: null });
      return;
    }
    if ( !h2.children.length ) {
      intro.parts.push({ path: [i], deep: true, heading: true });
      return;
    }
    if ( match(opts.single, h2) ) {
      pages.push({ main: [i], parts: [{ path: [i], deep: true, heading: false }], category: null });
      return;
    }
    if ( match(opts.inline, h2) ) {
      intro.parts.push({ path: [i], deep: false, heading: true });
      h2.children.forEach((h3, j) => {
        if ( match(opts.pages, h3) ) pages.push({ main: [i, j], parts: [{ path: [i, j], deep: true, heading: false }], category: null });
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
