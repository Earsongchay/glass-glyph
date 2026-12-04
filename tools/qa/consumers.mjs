import { execFileSync } from "node:child_process";
import {
  mkdtemp,
  mkdir,
  copyFile,
  writeFile,
  readFile,
  rm,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { build } from "vite";

// Published Angular libraries are partially compiled; application builders run the
// Angular linker over them before bundling, which is what makes them tree-shakeable.
const require = createRequire(
  createRequire(resolve("package.json")).resolve("@angular/build/package.json"),
);
const babel = require("@babel/core");
const { default: linkerPlugin } = await import(
  createRequire(resolve("package.json")).resolve("@angular/compiler-cli/linker/babel")
);
const linker = {
  name: "angular-linker",
  async transform(code, id) {
    if (!id.includes("@glassglyph/angular") || !code.includes("ɵɵngDeclare")) return;
    const result = await babel.transformAsync(code, {
      filename: id,
      babelrc: false,
      configFile: false,
      sourceMaps: false,
      plugins: [linkerPlugin],
    });
    return result?.code;
  },
};

const work = await mkdtemp(join(tmpdir(), "glassglyph-consumers-"));
const manifest = JSON.parse(await readFile("package.json", "utf8"));
function run(command, args, cwd) {
  return execFileSync(command, args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  });
}
try {
  const tarballs = {};
  for (const name of ["assets", "core", "react", "angular", "cli"]) {
    const output = run(
      "pnpm",
      ["pack", "--pack-destination", work],
      resolve("packages", name),
    );
    const path = output.trim().split("\n").at(-1);
    tarballs["@glassglyph/" + name] = "file:" + path;
  }
  for (const framework of ["react", "angular"]) {
    const cwd = join(work, framework);
    await mkdir(cwd);
    const deps =
      framework === "react"
        ? ["react", "react-dom"]
        : [
            "@angular/common",
            "@angular/compiler",
            "@angular/core",
            "@angular/platform-browser",
            "@angular/platform-server",
          ];
    const packages =
      framework === "react"
        ? ["assets", "core", "cli", "react"]
        : ["core", "angular"];
    const dependencies = Object.fromEntries(
      deps.map((dep) => [dep, manifest.devDependencies[dep]]),
    );
    for (const pkg of packages)
      dependencies["@glassglyph/" + pkg] = tarballs["@glassglyph/" + pkg];
    await writeFile(
      join(cwd, "package.json"),
      JSON.stringify({ private: true, type: "module", dependencies }),
    );
    run(
      "npm",
      [
        "install",
        "--ignore-scripts",
        "--no-audit",
        "--no-fund",
        "--package-lock=false",
        "--prefer-offline",
      ],
      cwd,
    );
    await copyFile(
      resolve("tools/qa", framework + "-consumer.mjs"),
      join(cwd, "consumer.mjs"),
    );
    if (framework === "react") {
      run(process.execPath, ["consumer.mjs"], cwd);
      run(join(cwd, "node_modules/.bin/glassglyph"), ["--help"], cwd);
    } else {
      // Bundle the published Angular ESM before executing it, as an application builder does.
      await bundle(cwd, "consumer.mjs", deps);
      run(process.execPath, ["dist/consumer.js"], cwd);
    }
    const named =
      framework === "react" ? "ClearGlass" : "GgClearGlassComponent";
    await writeFile(
      join(cwd, "named.mjs"),
      `export { ${named} } from "@glassglyph/${framework}";`,
    );
    const chunks = await bundle(cwd, "named.mjs", deps);
    assert.equal(
      chunks.length,
      1,
      framework + " named entry retained lazy chunks",
    );
    const code = chunks[0].code;
    assert.ok(
      !code.includes("sliding-window"),
      framework + " named entry included another asset",
    );
    const size = gzipSync(code).length;
    assert.ok(size <= 25 * 1024, framework + " budget exceeded: " + size);
    console.log(framework + " named consumer: " + size + " bytes gzip");
  }
} finally {
  await rm(work, { recursive: true, force: true });
}

async function bundle(cwd, entry, external) {
  const output = await build({
    root: cwd,
    configFile: false,
    logLevel: "error",
    build: {
      lib: {
        entry: join(cwd, entry),
        formats: ["es"],
        fileName: () => entry.replace(".mjs", ".js"),
      },
      minify: true,
      rolldownOptions: {
        plugins: [linker],
        external: (id) =>
          id.startsWith("node:") || external.some((dep) => id === dep || id.startsWith(dep + "/")),
      },
    },
  });
  return output[0].output.filter((file) => file.type === "chunk");
}
