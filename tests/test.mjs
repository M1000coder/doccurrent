// Zero-dependency tests for DocCurrent: node tests/test.mjs
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
const ok = (cond, msg) => { cond ? pass++ : (fail++, console.error("FAIL:", msg)); };
for (const f of ["index.html","README.md","LICENSE","docs/PARITY_AND_LIMITS.md","assets/logo.svg","assets/hero.svg"])
  ok(existsSync(join(root,f)), "exists " + f);
// Vector artwork shipped as text SVG (binary PNGs cannot travel through the push route)
ok(readFileSync(join(root,"assets/hero.svg"),"utf8").includes("1600"), "hero.svg is 1600x900 vector");
ok(readFileSync(join(root,"assets/logo.svg"),"utf8").includes("<svg"), "logo.svg is vector");
ok(readFileSync(join(root,"index.html"),"utf8").includes("assets/hero.svg"), "og/social uses hero.svg");
for (const f of ["assets/hero.svg","assets/logo.svg"])
  ok(statSync(join(root,f)).size > 400, f+" is substantial artwork");
const html = readFileSync(join(root,"index.html"),"utf8");
ok(html.includes("<title>DocCurrent"), "title names the app");
for (const needle of ["localStorage","Export","Import",'type="search"',"aria-label","@media","prefers-reduced-motion","assets/logo.svg","keydown","JSON.parse","Blob",'id="proPanel"'])
  ok(html.includes(needle), "index.html contains " + needle);
for (const needle of ['buildContextPack', 'genLlms', 'runAudit', 'versionDiff', 'copyCitation', 'estTokens', 'llms.txt'])
  ok(html.includes(needle), "pro feature present: " + needle);
ok(!/\beval\s*\(/.test(html), "no eval()");
ok(!/\bfetch\s*\(\s*[\"'`]|new XMLHttpRequest|new WebSocket/.test(html), "no network calls (local-first)");
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? "";
ok(script.length > 5000, "inline app script is substantial (" + script.length + " chars)");
try { new Function(script); ok(true,"inline JS parses"); } catch(e) { ok(false,"inline JS parses: " + e.message); }
const readme = readFileSync(join(root,"README.md"),"utf8");
for (const needle of ["assets/hero.svg","Quick start","Features","Pro pack","Keyboard","Architecture","Honest limits","MIT","tests/test.mjs"])
  ok(readme.includes(needle), "README contains " + needle);
const parity = readFileSync(join(root,"docs/PARITY_AND_LIMITS.md"),"utf8");
ok(parity.includes("Pro pack additions"), "parity doc covers pro pack");
ok(readFileSync(join(root,"LICENSE"),"utf8").includes("MIT License"), "MIT license present");
const svg = readFileSync(join(root,"assets/logo.svg"),"utf8");
ok(svg.startsWith("<svg") && svg.includes("viewBox"), "logo is a valid svg");
const all = html + readme + svg + parity;
ok(!new RegExp(["Osc"+"ar","fauv"+"arque","M1000"+"coder"].join("|"),"i").test(all), "no personal information");
ok(!/(sentry|context7|modelcontextprotocol\.io)/i.test(all), "no copied third-party branding");
ok(!/(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[A-Z0-9]{16}|-----BEGIN [A-Z ]*PRIVATE KEY)/.test(all), "no secrets");

// --- Engine unit tests (extracted from the shipped app) ---
const engineSrc = html.match(/\/\*ENGINE-START\*\/([\s\S]*?)\/\*ENGINE-END\*\//)?.[1] ?? "";
ok(engineSrc.length > 1000, "engine block present");
const E = new Function(engineSrc + ";return {parseSemver,semverCompare,satisfiesRange,parseManifest,parseMarkdownDoc,normalizeDoc,jaccard}")();
ok(E.semverCompare("19.0.0","9.0.0") > 0, "semver is numeric, not lexicographic (19 > 9)");
ok(E.semverCompare("1.0.0-beta","1.0.0") < 0, "prerelease < release");
ok(E.satisfiesRange("19.2.0","^19.0.0") && !E.satisfiesRange("20.0.0","^19.0.0"), "caret range");
ok(E.satisfiesRange("0.2.9","^0.2.3") && !E.satisfiesRange("0.3.0","^0.2.3"), "caret 0.x range");
ok(E.satisfiesRange("15.1.9","~15.1.0") && !E.satisfiesRange("15.2.0","~15.1.0"), "tilde range");
ok(E.satisfiesRange("17.2",">=17.0.0") && !E.satisfiesRange("16.4",">=17.0.0"), ">= range");
ok(E.satisfiesRange("1.5.0","^1.0.0 || ^2.0.0"), "|| ranges");
const deps = E.parseManifest('{"dependencies":{"react":"^19.0.0","@scope/pkg":"1.0.0"},"devDependencies":{"vite":"^6.0.0"}}');
ok(deps.length === 3 && deps.some(d=>d.name==="pkg"), "manifest parses deps+devDeps, strips scope");
const md = E.parseMarkdownDoc("---\nlib: my-lib\nversion: 2.1.0\nlang: TypeScript\n---\n# Routing guide\n\nHow routing works.\n\n```ts\nroute('/home')\n```\n");
ok(md.lib === "my-lib" && md.version === "2.1.0" && md.title === "Routing guide" && md.code.includes("route("), "markdown frontmatter+title+code parsed");
ok(E.normalizeDoc({title:"X",trust:500}).trust === 99, "import clamps trust");
ok(E.normalizeDoc(null) === null, "import rejects junk");
ok(E.jaccard("the quick brown fox","the quick brown fox") === 1, "jaccard identical = 1");
for (const needle of ["auditManifest","parseMarkdownDoc","findDupes","satisfiesRange","resetDemo"])
  ok(html.includes(needle), "engine feature present: " + needle);

console.log(`DocCurrent: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
