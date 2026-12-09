/**
 * Markdown → Foundry-ready HTML.
 *  - headings get the same id the website uses, so "#anchor" links work in Foundry too
 *  - ::: details / warning / tip containers become styled blocks
 *  - internal links become @UUID content links, images point inside the module
 */
import MarkdownIt from "markdown-it";
import container from "markdown-it-container";

/** Same algorithm as VuePress (@mdit-vue/shared) so anchors match the website */
export function slugify(str) {
  return str.normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[\u0000-\u001f]/g, "")
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/^(\d)/, "_$1")
    .toLowerCase();
}

const ANCHOR = /\s*\{#([\w-]+)\}\s*$/;
export const headingSlug = text => text.match(ANCHOR)?.[1] ?? slugify(text.replace(ANCHOR, ""));

/**
 * @param {object} hooks
 * @param {(href:string)=>({uuid:string, anchor?:string}|{url:string}|null)} hooks.link
 * @param {(src:string)=>string} hooks.image
 * @param {{name:string, uuid:string}[]} [hooks.mentions]  names linked automatically (first mention per page)
 */
export function createRenderer(hooks) {
  const md = new MarkdownIt({ html: true, linkify: false, typographer: false });

  // Containers ---------------------------------------------------------------
  md.use(container, "details", {
    render: (tokens, i) => {
      const t = tokens[i];
      if ( t.nesting !== 1 ) return "</div></details>\n";
      const title = t.info.trim().replace(/^details\s*/, "") || "…";
      return `<details class="aumyr-details"><summary>${md.utils.escapeHtml(title)}</summary><div class="aumyr-details-body">\n`;
    }
  });
  for ( const kind of ["warning", "tip", "info", "danger", "note"] ) {
    md.use(container, kind, {
      render: (tokens, i) => {
        const t = tokens[i];
        if ( t.nesting !== 1 ) return "</aside>\n";
        const title = t.info.trim().slice(kind.length).trim();
        const head = title ? `<p class="aumyr-callout-title">${md.utils.escapeHtml(title)}</p>` : "";
        return `<aside class="aumyr-callout aumyr-callout-${kind}">${head}\n`;
      }
    });
  }

  // Heading ids --------------------------------------------------------------
  md.core.ruler.push("aumyr_heading_ids", state => {
    const tokens = state.tokens;
    for ( let i = 0; i < tokens.length; i++ ) {
      if ( tokens[i].type !== "heading_open" ) continue;
      const inline = tokens[i + 1];
      const raw = inline.content;
      tokens[i].attrSet("id", headingSlug(raw));
      if ( ANCHOR.test(raw) ) {
        inline.content = raw.replace(ANCHOR, "");
        const last = inline.children.at(-1);
        if ( last?.type === "text" ) last.content = last.content.replace(ANCHOR, "");
      }
    }
  });

  // Links → @UUID ------------------------------------------------------------
  md.core.ruler.push("aumyr_links", state => {
    for ( const block of state.tokens ) {
      if ( block.type !== "inline" || !block.children ) continue;
      const out = [];
      const kids = block.children;
      for ( let i = 0; i < kids.length; i++ ) {
        const t = kids[i];
        if ( t.type !== "link_open" ) { out.push(t); continue; }
        const href = t.attrGet("href");
        const target = hooks.link(href);
        if ( !target ) { out.push(t); continue; }
        if ( "url" in target ) { t.attrSet("href", target.url); out.push(t); continue; }
        // Collect the label up to the matching link_close
        let j = i + 1;
        let label = "";
        for ( ; j < kids.length && kids[j].type !== "link_close"; j++ ) label += kids[j].content ?? "";
        const text = new state.Token("text", "", 0);
        const anchor = target.anchor ? `#${target.anchor}` : "";
        text.content = `@UUID[${target.uuid}${anchor}]{${label.replace(/[{}]/g, "")}}`;
        out.push(text);
        i = j;
      }
      block.children = out;
    }
  });

  // Mentions → @UUID: first occurrence of a known name in each rendered page --
  const mentions = (hooks.mentions ?? []).filter(m => m.name.length >= 4).sort((a, b) => b.name.length - a.name.length);
  const byName = new Map(mentions.map(m => [m.name, m]));
  const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = mentions.length
    ? new RegExp(`(?<![\\p{L}\\p{N}])(?:${mentions.map(m => escape(m.name)).join("|")})(?![\\p{L}\\p{N}])`, "gu")
    : null;
  md.core.ruler.push("aumyr_mentions", state => {
    if ( !pattern ) return;
    const env = state.env;
    env.used ??= new Set();
    state.tokens.forEach((block, b) => {
      if ( (block.type !== "inline") || !block.children ) return;
      if ( state.tokens[b - 1]?.type === "heading_open" ) return;   // never in headings
      let inLink = 0;
      block.children = block.children.map(t => {
        if ( t.type === "link_open" ) inLink++;
        if ( t.type === "link_close" ) inLink--;
        if ( (t.type !== "text") || inLink || t.content.includes("@UUID[") ) return t;
        let changed = false;
        const content = t.content.replace(pattern, name => {
          const m = byName.get(name);
          if ( !m || env.used.has(m.uuid) || (m.uuid === env.self) || (name === env.selfName) ) return name;
          env.used.add(m.uuid);
          changed = true;
          return `@UUID[${m.uuid}]{${name}}`;
        });
        if ( !changed ) return t;
        const text = new state.Token("text", "", 0);
        text.content = content;
        return text;
      });
    });
  });

  // Images -------------------------------------------------------------------
  const defaultImage = md.renderer.rules.image;
  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const t = tokens[idx];
    t.attrSet("src", hooks.image(t.attrGet("src")));
    if ( /^banner$/i.test(t.content) ) t.attrJoin("class", "aumyr-banner");
    return defaultImage(tokens, idx, options, env, self);
  };

  return {
    /** @param {{self?:string, selfName?:string}} [env]  the page or document being rendered (never linked to itself) */
    render(markdown, env = {}) {
      // <AtlasMap … /> map widgets of the site: Foundry has its own maps
      let html = md.render(markdown.replace(/^<AtlasMap\b[^>]*\/>[ \t]*$/gm, ""), { ...env });
      // Inline HTML images written by hand in the Markdown
      html = html.replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/g, (_, a, src, b) => a + hooks.image(src) + b);
      return html;
    }
  };
}
