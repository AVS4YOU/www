import React from "react";
import groups from "virtual:design-tokens";
import styles from "./foundations.module.scss";

const FILES_SHOWN = 3;

const usesText = uses => {
  if (uses.length === 0) return "not used in the code yet";
  const total = uses.reduce((sum, [, count]) => sum + count, 0);
  const files = uses.slice(0, FILES_SHOWN).map(([file, count]) => `${file.replace(/^src\//, "")} ${count}`).join(", ");
  return `${total} in ${uses.length} ${uses.length === 1 ? "file" : "files"}: ${files}${uses.length > FILES_SHOWN ? ` and ${uses.length - FILES_SHOWN} more` : ""}`;
};

// Every token of these kinds, from src/styles/tokens.scss. `sample` draws one token, `note` stands above them all.
export const TokenTable = ({ kinds, note, sample }) => [note && <p key="note">{note}</p>, ...groups.filter(({ kind }) => kinds.includes(kind)).map(({ title, tokens }) => (
  <React.Fragment key={title}>
    <h2 className={styles.title}>{title}</h2>
    <table className={styles.table}>
      <thead><tr><th>Sample</th><th>Name in SCSS and in JS</th><th>Value</th><th>Where to use it</th><th>Used most in</th></tr></thead>
      <tbody>
        {tokens.map(token => (
          <tr key={token.name}>
            <td>{sample(token)}</td>
            <td><code className={styles.name}>${token.name}</code><code>tokens.{token.jsName}</code></td>
            <td><code>{token.value}</code></td>
            <td>{token.usage}</td>
            <td>{usesText(token.uses)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </React.Fragment>
))];

// The largest value of a kind in px, for a drawing to scale
export const largest = kinds => Math.max(...groups.filter(({ kind }) => kinds.includes(kind)).flatMap(({ tokens }) => tokens.map(({ value }) => parseFloat(value))));
