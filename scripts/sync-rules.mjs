#!/usr/bin/env node
// Generate .cursor/rules/*.mdc from skills (engineering, productivity, misc).
// Bundled reference markdown stays beside each skill under skills/.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUCKETS = ["engineering", "productivity", "misc"];
const RULES_DIR = path.join(REPO, ".cursor", "rules");

function extractFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  return { meta: match[1], body: match[2] };
}

function extractDescription(meta) {
  const lines = meta.split(/\r?\n/);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.startsWith("description:")) {
      i++;
      continue;
    }
    let rest = line.slice("description:".length).trim();
    if (rest === ">" || rest === "|") {
      const parts = [];
      i++;
      while (i < lines.length && /^  /.test(lines[i])) {
        parts.push(lines[i].trim());
        i++;
      }
      return parts.join(" ").trim();
    }
    if (
      (rest.startsWith('"') && rest.endsWith('"')) ||
      (rest.startsWith("'") && rest.endsWith("'"))
    ) {
      rest = rest.slice(1, -1);
    }
    return rest.trim();
  }
  return "";
}

function rewriteMarkdownLinks(body, skillDir) {
  let out = body.replace(
    /\]\((\.\/)?([^)#]+?\.md)(#[^)]*)?\)/g,
    (full, _dot, file, hash = "") => {
      if (/^(https?:|mailto:)/i.test(file)) return full;
      const abs = path.resolve(skillDir, file);
      const fromRepo = path.relative(REPO, abs).split(path.sep).join("/");
      return `](${fromRepo}${hash})`;
    },
  );
  out = out.replace(
    /\]\((\.\/)?(scripts\/[^)]+)\)/g,
    (full, _dot, rel) => {
      if (/^(https?:|mailto:)/i.test(rel)) return full;
      const abs = path.resolve(skillDir, rel);
      const fromRepo = path.relative(REPO, abs).split(path.sep).join("/");
      return `](${fromRepo})`;
    },
  );
  return out;
}

function stripSkillOnlyLines(body) {
  return body
    .replace(
      /run `\/setup-matt-pocock-skills`/gi,
      "apply the **setup-matt-pocock-skills** rule (or run setup if `docs/agents/` is missing)",
    )
    .replace(
      /run `\/setup-matt-pocock-skills`/gi,
      "apply the **setup-matt-pocock-skills** rule",
    );
}

function skillToRule(skillMdPath) {
  const skillDir = path.dirname(skillMdPath);
  const name = path.basename(skillDir);
  const raw = fs.readFileSync(skillMdPath, "utf8");
  const { meta, body } = extractFrontmatter(raw);
  const description = extractDescription(meta);
  if (!description) {
    throw new Error(`No description in ${skillMdPath}`);
  }

  let content = stripSkillOnlyLines(rewriteMarkdownLinks(body.trim(), skillDir));

  const alwaysApply =
    /alwaysApply:\s*true/i.test(meta) ||
    (name === "caveman" && false); // explicit workflows stay opt-in

  const frontmatter = [
    "---",
    `description: ${JSON.stringify(description)}`,
    "alwaysApply: false",
    "---",
    "",
  ].join("\n");

  if (alwaysApply) {
    // reserved for future index rules
  }

  const outPath = path.join(RULES_DIR, `${name}.mdc`);
  fs.writeFileSync(outPath, frontmatter + content + "\n", "utf8");
  return { name, outPath };
}

function main() {
  fs.mkdirSync(RULES_DIR, { recursive: true });
  const written = [];

  for (const bucket of BUCKETS) {
    const bucketDir = path.join(REPO, "skills", bucket);
    if (!fs.existsSync(bucketDir)) continue;

    for (const name of fs.readdirSync(bucketDir)) {
      const skillMd = path.join(bucketDir, name, "SKILL.md");
      if (!fs.existsSync(skillMd)) continue;
      if (name === "git-guardrails-claude-code") continue;
      written.push(skillToRule(skillMd));
    }
  }

  console.log(`Wrote ${written.length} rules to .cursor/rules/`);
  for (const { name } of written) {
    console.log(`  - ${name}.mdc`);
  }
}

main();
