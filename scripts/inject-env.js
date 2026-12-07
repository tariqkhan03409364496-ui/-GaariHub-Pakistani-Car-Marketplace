// Vercel build step: writes js/config.js from the SUPABASE_URL and SUPABASE_ANON_KEY environment variables.
// If they are not set, js/config.js is left unchanged.
const fs = require("fs");
const path = require("path");
const url = (process.env.SUPABASE_URL || "").trim();
const key = (process.env.SUPABASE_ANON_KEY || "").trim();
if (!url || !key) {
  console.log("SUPABASE_URL / SUPABASE_ANON_KEY not set; keeping js/config.js as committed.");
  process.exit(0);
}
const out = "// Generated at build time from Vercel environment variables.\n" +
  "var SUPABASE_URL = " + JSON.stringify(url.replace(/\/+$/, "")) + ";\n" +
  "var SUPABASE_ANON_KEY = " + JSON.stringify(key) + ";\n";
fs.writeFileSync(path.join(__dirname, "..", "js", "config.js"), out);
console.log("Wrote js/config.js for " + url);
