// Copies the web app into www/ for the Android build, and keeps vendor/ in sync for the website.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "www");
fs.copyFileSync(path.join(root, "node_modules/@supabase/supabase-js/dist/umd/supabase.js"), path.join(root, "vendor/supabase.js"));
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of ["index.html", "data.js", "manifest.webmanifest", "sw.js", "config.js", "error.html"]) {
  if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(out, f));
}
for (const d of ["icons", "vendor"]) fs.cpSync(path.join(root, d), path.join(out, d), { recursive: true });
console.log("www/ ready");
