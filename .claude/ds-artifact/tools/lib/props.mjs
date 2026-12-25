// The properties of a component: from its propTypes, from its default values and from the names it takes out of its props
import fs from "node:fs";
import path from "node:path";
import { CLIENT, importOfSite } from "./paths.mjs";

const { parseSync } = await importOfSite("vite");

const TYPES = { string: "string", number: "number", bool: "boolean", func: "function", node: "node", element: "element", object: "object", array: "array", any: "any" };

const walk = (node, visit) => {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) return node.forEach(one => walk(one, visit));
  if (typeof node.type === "string") visit(node);
  for (const [key, value] of Object.entries(node)) if (key !== "parent") walk(value, visit);
};

// index.js of a folder may only pass on what another file has
export const fileOf = from => ["", ".js", "/index.js", "/index.jsx"].map(end => path.join(CLIENT, from + end)).find(file => fs.statSync(file, { throwIfNoEntry: false })?.isFile());

export const propsOf = ({ from, what }) => {
  const file = fileOf(from);
  const text = fs.readFileSync(file, "utf8");
  const { program, comments } = parseSync(file.replace(/\.js$/, ".jsx"), text);
  const source = node => text.slice(node.start, node.end);
  const props = new Map();
  const prop = name => { if (!props.has(name)) props.set(name, { name, type: "", required: false, initial: "", note: "" }); return props.get(name); };
  const typeOf = node => {
    const written = source(node).replace(/\s+/g, " ");
    const required = /\.isRequired$/.test(written);
    const plain = written.replace(/\.isRequired$/, "");
    const simple = /^(?:PropTypes\.)?(\w+)$/.exec(plain);
    const list = /^(?:PropTypes\.)?oneOf\(\[(.*)\]\)$/.exec(plain);
    const either = /^(?:PropTypes\.)?oneOfType\(\[(.*)\]\)$/.exec(plain);
    return { required, type: simple ? TYPES[simple[1]] ?? simple[1] : list ? list[1].split(",").map(one => one.trim()).join(" | ") : either ? either[1].replaceAll("PropTypes.", "").split(",").map(one => TYPES[one.trim()] ?? one.trim()).join(" | ") : plain.replaceAll("PropTypes.", "") };
  };
  const readTypes = object => object.properties.forEach(one => {
    if (one.type !== "Property") return;
    const note = comments.filter(comment => comment.end <= one.start && /^\s*$/.test(text.slice(comment.end, one.start))).map(comment => comment.value.trim())[0];
    Object.assign(prop(source(one.key).replace(/["']/g, "")), typeOf(one.value), note ? { note } : {});
  });
  const readPattern = pattern => pattern.properties.forEach(one => {
    if (one.type !== "Property" || one.key.type !== "Identifier") return;
    const found = prop(one.key.name);
    if (one.value.type === "AssignmentPattern") found.initial = source(one.value.right);
  });

  // The function or class of this name; for a default export, the one that is exported
  let wanted = what;
  if (what === "default") {
    const out = program.body.find(node => node.type === "ExportDefaultDeclaration")?.declaration;
    let inner = out;
    while (inner?.type === "CallExpression") inner = inner.arguments[0];
    wanted = inner?.type === "Identifier" ? inner.name : inner?.id?.name;
    if (inner && inner.type !== "Identifier" && !wanted) wanted = inner;
  }
  let body = typeof wanted === "object" ? wanted : null;
  walk(program, node => {
    if (node.type === "VariableDeclarator" && node.id.name === wanted) body = node.init;
    if (["FunctionDeclaration", "ClassDeclaration"].includes(node.type) && node.id?.name === wanted) body = node;
    if (node.type === "AssignmentExpression" && node.left.type === "MemberExpression" && node.left.object.name === wanted && node.right.type === "ObjectExpression") {
      if (node.left.property.name === "propTypes") readTypes(node.right);
      if (node.left.property.name === "defaultProps") node.right.properties.forEach(one => { prop(source(one.key)).initial = source(one.value); });
    }
  });
  while (body?.type === "CallExpression") body = body.arguments[0];
  const first = body?.params?.[0];
  if (first?.type === "ObjectPattern") readPattern(first);
  const names = first?.type === "Identifier" ? [first.name] : [];
  walk(body, node => {
    if (node.type === "PropertyDefinition" && node.key.name === "propTypes" && node.value?.type === "ObjectExpression") readTypes(node.value);
    if (node.type === "VariableDeclarator" && node.id.type === "ObjectPattern" && (/^(this\.)?props$/.test(source(node.init ?? node.id)) || names.includes(node.init?.name))) readPattern(node.id);
    if (node.type === "MemberExpression" && !node.computed && /^this\.props$|^props$/.test(source(node.object))) prop(node.property.name);
  });
  props.delete("pageContext");
  return [...props.values()].filter(({ name }) => /^[A-Za-z_]\w*$/.test(name));
};
