// Read-only survey of one page of a Figma file. Run through use_figma.
// Leave PAGE_ID as is to survey the first page; the result lists every page,
// so run it again with another page ID to survey that page.
const PAGE_ID = "__PAGE_ID__";
const MAX = 60;

const pages = figma.root.children.map((p) => ({ id: p.id, name: p.name }));
const target = PAGE_ID.startsWith("__")
  ? figma.root.children[0]
  : figma.root.children.find((p) => p.id === PAGE_ID);
if (!target) return { error: "Page not found: " + PAGE_ID, pages };
await figma.setCurrentPageAsync(target);

// Screens sit directly on the page or inside (nested) sections.
const screens = [];
const usage = new Map();
function collect(parent, section) {
  for (const n of parent.children) {
    if (n.visible === false) continue;
    if (n.type === "SECTION") {
      collect(n, section ? section + " / " + n.name : n.name);
    } else if (n.type === "FRAME" && n.width >= 240 && n.height >= 240) {
      const instances = n.findAllWithCriteria({ types: ["INSTANCE"] });
      let used = 0;
      for (const i of instances) {
        // IDs starting with "I" are nested inside another instance.
        if (i.id.startsWith("I")) continue;
        used++;
        const main = i.mainComponent;
        if (!main) continue;
        const set = main.parent && main.parent.type === "COMPONENT_SET" ? main.parent : main;
        const row = usage.get(set.key) || { name: set.name, key: set.key, fromLibrary: main.remote, count: 0 };
        row.count++;
        usage.set(set.key, row);
      }
      screens.push({
        id: n.id,
        name: n.name.slice(0, 80),
        section,
        size: Math.round(n.width) + "x" + Math.round(n.height),
        instances: used,
        texts: n.findAllWithCriteria({ types: ["TEXT"] }).length,
      });
    }
  }
}
collect(target, null);

const localComponents = target
  .findAllWithCriteria({ types: ["COMPONENT_SET", "COMPONENT"] })
  .filter((c) => !(c.parent && c.parent.type === "COMPONENT_SET"))
  .map((c) => ({ id: c.id, name: c.name, variants: c.type === "COMPONENT_SET" ? c.children.length : 1 }));

const collections = (await figma.variables.getLocalVariableCollectionsAsync()).map((c) => ({
  name: c.name,
  variables: c.variableIds.length,
  modes: c.modes.map((m) => m.name),
}));
const textStyles = (await figma.getLocalTextStylesAsync()).map(
  (s) => s.name + ": " + s.fontName.family + " " + s.fontName.style + " " + s.fontSize
);
const paintStyles = (await figma.getLocalPaintStylesAsync()).map((s) => s.name);
const effectStyles = (await figma.getLocalEffectStylesAsync()).map((s) => s.name);

const cap = (list) => ({ total: list.length, items: list.slice(0, MAX) });
return {
  pages,
  surveyedPage: target.name,
  screens: cap(screens),
  componentsUsed: cap([...usage.values()].sort((a, b) => b.count - a.count)),
  localComponents: cap(localComponents),
  collections,
  textStyles: cap(textStyles),
  paintStyles: cap(paintStyles),
  effectStyles: cap(effectStyles),
};
