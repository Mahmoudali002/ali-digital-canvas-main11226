import { build } from "esbuild";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const testDir = path.join(rootDir, "src", "test");
const outDir = path.join(rootDir, "node_modules", ".cache", "portfolio-tests");
const setupUrl = pathToFileURL(path.join(rootDir, "scripts", "test-setup.mjs")).href;

const entryPoints = fs
  .readdirSync(testDir)
  .filter((file) => /\.test\.tsx?$/.test(file))
  .sort()
  .map((file) => path.join(testDir, file));

if (entryPoints.length === 0) {
  console.error("No test files found in src/test/");
  process.exit(1);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

try {
  await build({
    entryPoints,
    outdir: outDir,
    bundle: true,
    platform: "node",
    format: "esm",
    target: "node20",
    jsx: "automatic",
    packages: "external",
    tsconfig: path.join(rootDir, "tsconfig.app.json"),
    outExtension: { ".js": ".mjs" },
    define: {
      "import.meta.env.DEV": "false",
      "import.meta.env.PROD": "false",
      "import.meta.env.MODE": '"test"',
    },
  });

  const builtFiles = fs
    .readdirSync(outDir)
    .filter((file) => file.endsWith(".mjs"))
    .sort()
    .map((file) => path.join(outDir, file));

  const result = spawnSync(
    process.execPath,
    ["--import", setupUrl, "--test", ...builtFiles],
    {
      stdio: "inherit",
      cwd: rootDir,
    },
  );

  process.exitCode = result.status ?? 1;
} finally {
  fs.rmSync(outDir, { recursive: true, force: true });
}
