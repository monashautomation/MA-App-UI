#!/usr/bin/env node
// Install MA UI items into an app from this checkout (no website needed).
//   node scripts/add.mjs <app-dir> [item ...] [--overwrite]
// Items default to "ma-all". Names are listed in COMPONENTS.md.
// Needs: `pnpm install` in this repo once; the app needs a shadcn components.json
// (MA-App-Template has one; otherwise run `npx shadcn@latest init` in the app).
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const overwrite = args.includes("--overwrite");
const [appArg, ...rest] = args.filter((a) => a !== "--overwrite");
if (!appArg) {
  console.error("usage: node scripts/add.mjs <app-dir> [item ...] [--overwrite]");
  process.exit(1);
}
const app = resolve(appArg);
if (!existsSync(join(app, "components.json"))) {
  console.error(`${app} has no components.json. Run \`npx shadcn@latest init\` there first.`);
  process.exit(1);
}
const shadcn = join(repo, "node_modules/.bin/shadcn");
if (!existsSync(shadcn)) {
  console.error(`Run \`pnpm install\` in ${repo} first.`);
  process.exit(1);
}
const items = rest.length ? rest : ["ma-all"];

// Serve a freshly built copy of the registry on a random local port.
const out = mkdtempSync(join(tmpdir(), "ma-ui-"));
const server = createServer((req, res) => {
  const file = join(out, decodeURIComponent((req.url ?? "/").replace(/^\/r\//, "").split("?")[0]));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": "application/json" }).end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${server.address().port}`;
const env = {
  ...process.env,
  MA_REGISTRY_URL: base,
  REGISTRY_FILE: join(out, "registry.json"),
  NO_PROXY: "127.0.0.1,localhost",
  no_proxy: "127.0.0.1,localhost",
};
const run = (cmd, argv, cwd) => {
  const r = spawnSync(cmd, argv, { cwd, env, stdio: "inherit" });
  if (r.status !== 0) {
    server.close();
    process.exit(r.status ?? 1);
  }
};
run(process.execPath, ["scripts/build-registry-json.mjs"], repo);
run(shadcn, ["build", join(out, "registry.json"), "--output", out], repo);
// Async: the CLI fetches from the server running in this same process.
const code = await new Promise((done) => {
  spawn(
    shadcn,
    ["add", ...items.map((i) => `${base}/r/${i}.json`), "-y", ...(overwrite ? ["--overwrite"] : [])],
    {
      cwd: app,
      env,
      stdio: "inherit",
    },
  ).on("exit", done);
});
server.close();
if (code !== 0) process.exit(code ?? 1);
console.log(
  `\nInstalled ${items.join(", ")} into ${app}. If you use the theme, import "@/lib/ma-fonts" once in your root layout.`,
);
