// Renames the visible brand "Noon Store" to "Shopfront".
// Run from the ROOT of the repo (the folder that contains api/ and web/):   node rename-brand.mjs
// It only changes the exact texts listed below, in the files listed below, and prints what it did.
// Running it twice is safe: the second run changes nothing.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const edits = [
  ["web/src/Components/Navbar/Navbar.jsx", [["Noon<span>.</span>Store", "Shop<span>.</span>front"]]],
  ["web/src/Components/Footer/Footer.jsx", [
    ["Noon<span>.</span>Store", "Shop<span>.</span>front"],
    ["support@noonstore.example", "support@shopfront.example"],
    ["Noon Store. All rights reserved.", "Shopfront. All rights reserved."],
  ]],
  ["web/src/admin/AdminLayout.jsx", [["Noon<span>.</span>Admin", "Shopfront<span>.</span>Admin"]]],
  ["web/public/index.html", [["<title>React App</title>", "<title>Shopfront</title>"]]],
  ["web/public/manifest.json", [
    ['"short_name": "React App"', '"short_name": "Shopfront"'],
    ['"name": "Create React App Sample"', '"name": "Shopfront"'],
  ]],
  ["web/README.md", [["# Noon Store: web", "# Shopfront: web"], ["[Noon Store API]", "[Shopfront API]"]]],
  ["README.md", [
    ["# Noon Store: full-stack e-commerce", "# Shopfront: full-stack e-commerce"],
    ["A Noon-style online store", "An online store"],
  ]],
  ["api/src/modules/services/send-email.service.js", [['"Noon Store" <', '"Shopfront" <']]],
  ["api/src/payment-handler/paymob.js", [['"Noon Store order"', '"Shopfront order"']]],
  ["api/src/docs/openapi.js", [['"Noon Store API"', '"Shopfront API"']]],
];

let total = 0;
for (const [file, pairs] of edits) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) { console.log(`skip (not found): ${file}`); continue; }
  let text = fs.readFileSync(p, "utf8");
  let n = 0;
  for (const [from, to] of pairs) {
    const parts = text.split(from);
    n += parts.length - 1;
    text = parts.join(to);
  }
  if (n) fs.writeFileSync(p, text);
  total += n;
  console.log(`${n ? "changed" : "no change"}: ${file}${n ? ` (${n})` : ""}`);
}
console.log(`\nDone: ${total} replacement(s).`);
