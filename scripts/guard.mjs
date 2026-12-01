/** Which files may an agent change? Used by the agent pipeline and again on the pull request. */
const content = [/^content\//, /^messages\//, /^public\//, /^data\//];
const locked = [/^\.github\//, /^\.claude\//, /^(AGENTS|CLAUDE)\.md$/, /^scripts\/guard\.mjs$/, /^scripts\/slack\.sh$/, /^tests\/e2e\//, /^(playwright|vitest|eslint|postcss|next)\.config\./, /^(package\.json|pnpm-lock\.yaml|pnpm-workspace\.yaml|tsconfig\.json)$/, /(^|\/)\.env/, /^app\/api\//, /^lib\/slack\.ts$/, /^proxy\.ts$/];

export function violations(files, type) {
  return files.flatMap((file) => {
    if (locked.some((r) => r.test(file))) return [`${file}: only a developer may change this file`];
    if (type !== "code" && !content.some((r) => r.test(file))) return [`${file}: a content request may not change code`];
    return [];
  });
}

export const onlyContent = (files) => files.every((f) => content.some((r) => r.test(f)));

if (process.argv[1]?.endsWith("guard.mjs")) {
  const { readFileSync } = await import("node:fs");
  const files = readFileSync(0, "utf8").split("\n").filter(Boolean);
  const problems = violations(files, process.argv[2] ?? "content");
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  console.log(`Guard passed for ${files.length} file(s).`);
}
