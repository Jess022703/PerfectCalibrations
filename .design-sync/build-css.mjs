// design-sync build helper — compiles a static stylesheet for the DS bundle.
//
// This site uses Tailwind v4 (JIT, no static stylesheet) plus next/font/google
// for Inter, which self-hosts under an obfuscated build-time class name that a
// static scrape can't recover. This script produces the equivalent static
// artifact: Tailwind CLI output (scans the whole repo for classes actually in
// use) + the real Inter @font-face rules (fonts/inter.css, fetched once from
// Google Fonts and committed) + a plain `body` rule so previews use Inter
// without relying on next/font's runtime class.
import { execSync } from "node:child_process";
import { readFileSync, appendFileSync } from "node:fs";

const OUT = "./.design-sync/.cache/tailwind-compiled.css";

execSync(`npx @tailwindcss/cli -i ./app/globals.css -o ${OUT}`, { stdio: "inherit" });

appendFileSync(OUT, "\n" + readFileSync("./.design-sync/fonts/inter.css", "utf8"));
appendFileSync(
  OUT,
  "\nbody {\n  font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;\n}\n",
);

console.error(`  wrote ${OUT}`);
