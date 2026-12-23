// Read-only handoff audit. Run through use_figma after replacing __NODE_ID__.
// It never mutates the file. Results are leads to review, not verdicts.
const NODE_ID = "__NODE_ID__";
const MAX_SAMPLES = 15;

const root = await figma.getNodeByIdAsync(NODE_ID);
if (!root) return { error: "Node not found: " + NODE_ID };

// Load the page that holds the node.
let page = root;
while (page && page.type !== "PAGE") page = page.parent;
if (page) await figma.setCurrentPageAsync(page);

const counts = {};
const samples = {};
let scanned = 0;

function report(kind, node, detail) {
  counts[kind] = (counts[kind] || 0) + 1;
  samples[kind] = samples[kind] || [];
  if (samples[kind].length < MAX_SAMPLES) {
    samples[kind].push({ id: node.id, name: node.name.slice(0, 60), detail });
  }
}

const solids = (paints) =>
  Array.isArray(paints) ? paints.filter((p) => p.visible !== false && p.type === "SOLID") : [];
const visiblePaints = (paints) =>
  Array.isArray(paints) ? paints.filter((p) => p.visible !== false) : [];
const alpha = (p) => (p.opacity === undefined ? 1 : p.opacity);
const hex = (c) =>
  "#" + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");

function luminance(c) {
  const f = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}
function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Nearest ancestor background, or null when it cannot be computed safely.
function backgroundOf(node) {
  for (let p = node.parent; p && p.type !== "PAGE"; p = p.parent) {
    if ("opacity" in p && p.opacity < 1) return null;
    const fills = "fills" in p ? visiblePaints(p.fills) : [];
    if (fills.length === 0) continue;
    const top = fills[fills.length - 1];
    return top.type === "SOLID" && alpha(top) === 1 ? top.color : null;
  }
  return null;
}

const DEFAULT_NAME = /^(Frame|Group|Rectangle|Ellipse|Vector|Line|Polygon|Star|Component|Section) \d+$/;
const INTERACTIVE_EN = /\b(button|btn|input|checkbox|radio|toggle|switch|tab|link|select)\b/i;
// \b does not work next to Vietnamese letters, so match on separators instead.
const INTERACTIVE_VI = /(^|[^\p{L}\p{N}])(nút|ô nhập|ô chọn|ô tìm kiếm|công tắc|liên kết|lựa chọn|lọc)(?=$|[^\p{L}\p{N}])/iu;
function looksInteractive(node) {
  // Variants are named "Prop=Value", so also check the component set's name.
  const setName = node.parent && node.parent.type === "COMPONENT_SET" ? node.parent.name : "";
  return [node.name, setName].some((n) => {
    const name = n.normalize("NFC");
    return INTERACTIVE_EN.test(name) || INTERACTIVE_VI.test(name);
  });
}
const SPACING = ["itemSpacing", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft"];

function checkTokens(node) {
  for (const [prop, styleProp] of [["fills", "fillStyleId"], ["strokes", "strokeStyleId"]]) {
    if (!(prop in node)) continue;
    const styled = typeof node[styleProp] === "string" && node[styleProp] !== "";
    const raw = solids(node[prop]).filter((p) => !(p.boundVariables && p.boundVariables.color));
    if (!styled && raw.length) report("hardcodedColor", node, prop + " " + raw.map((p) => hex(p.color)).join(", "));
  }
  if (node.type === "TEXT") {
    const bound = node.boundVariables && node.boundVariables.fontSize;
    if (node.textStyleId === "" && !bound) report("noTextStyle", node, "fontSize " + String(node.fontSize));
  }
  if ("layoutMode" in node && node.layoutMode !== "NONE") {
    const bound = node.boundVariables || {};
    const raw = SPACING.filter((k) => node[k] && !bound[k]);
    if (raw.length) report("hardcodedSpacing", node, raw.map((k) => k + "=" + node[k]).join(", "));
  }
}

function checkStructure(node) {
  if (DEFAULT_NAME.test(node.name)) report("defaultName", node, node.type);
  if (node.type === "FRAME") {
    if (node.detachedInfo) report("detachedInstance", node, "detached from component");
    if (node.layoutMode === "NONE" && node.children.length > 1) {
      report("noAutoLayout", node, node.children.length + " children");
    }
  }
}

function checkText(node) {
  const size = typeof node.fontSize === "number" ? node.fontSize : null;
  if (size !== null && size < 12) report("smallText", node, size + "px");

  const fills = visiblePaints(node.fills);
  const bg = backgroundOf(node);
  const simple = fills.length === 1 && fills[0].type === "SOLID" && alpha(fills[0]) === 1 && node.opacity === 1;
  if (!bg || !simple || size === null) {
    report("contrastUnknown", node, "check visually");
    return;
  }
  const bold = typeof node.fontWeight === "number" && node.fontWeight >= 700;
  const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
  const got = ratio(fills[0].color, bg);
  if (got < need) {
    report("contrast", node, got.toFixed(2) + ":1, needs " + need + ":1, " + hex(fills[0].color) + " on " + hex(bg));
  }
}

function checkTarget(node) {
  if (node.type === "TEXT" && !(node.reactions && node.reactions.length)) return;
  const hasReaction = "reactions" in node && node.reactions.length > 0;
  const named = ["INSTANCE", "COMPONENT", "FRAME"].includes(node.type) && looksInteractive(node);
  if ((hasReaction || named) && (node.width < 44 || node.height < 44)) {
    report("smallTarget", node, Math.round(node.width) + "x" + Math.round(node.height));
  }
}

function walk(node, insideInstance) {
  if (node.visible === false) return;
  scanned++;
  // Tokens and structure inside an instance belong to its main component.
  if (!insideInstance && node.type !== "PAGE" && node.type !== "SECTION") {
    if (node.type !== "INSTANCE") checkTokens(node);
    checkStructure(node);
    checkTarget(node);
  }
  if (node.type === "TEXT") checkText(node);
  if ("children" in node) {
    for (const child of node.children) walk(child, insideInstance || node.type === "INSTANCE");
  }
}

walk(root, false);
return { root: { id: root.id, name: root.name, type: root.type }, scanned, counts, samples };
