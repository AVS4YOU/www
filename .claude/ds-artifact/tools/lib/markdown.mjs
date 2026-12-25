// Markdown of the READMEs -> HTML, for out/index.html only: headings, lists, tables, code, bold, links
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const inline = text => escape(text).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");

export const toHtml = text => {
  const out = [];
  let list = "";
  const close = () => { if (list) out.push(`</${list}>`); list = ""; };
  const lines = text.replaceAll("\r\n", "\n").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const heading = /^(#+) (.+)/.exec(line);
    const item = /^\s*(?:([-*])|\d+\.) (.+)/.exec(line);
    if (item) {
      const kind = item[1] ? "ul" : "ol";
      if (list !== kind) { close(); out.push(`<${kind}>`); list = kind; }
      out.push(`<li>${inline(item[2])}</li>`);
      continue;
    }
    close();
    if (heading) out.push(`<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`);
    else if (line.startsWith("```")) {
      const code = [];
      while (!lines[++i].startsWith("```")) code.push(lines[i]);
      out.push(`<pre>${escape(code.join("\n"))}</pre>`);
    } else if (line.startsWith("|")) {
      const cells = row => row.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(cell => inline(cell.trim().replaceAll("\\|", "|")));
      const rows = [];
      for (; lines[i]?.startsWith("|"); i++) if (!/^\|[-|: ]+\|$/.test(lines[i])) rows.push(cells(lines[i]));
      i--;
      out.push(`<table>${rows.map((row, at) => `<tr>${row.map(cell => (at ? `<td>${cell}</td>` : `<th>${cell}</th>`)).join("")}</tr>`).join("")}</table>`);
    } else if (line.trim()) out.push(`<p>${inline(line)}</p>`);
  }
  close();
  return out.join("\n");
};
