const archiver = require("archiver");
const fs = require("fs");

console.log("📦 Zipping dist + netlify...");

// Write a deploy-only toml without [build] section
fs.writeFileSync(
   "deploy-netlify.toml",
   `
[functions]
  directory = "netlify/functions"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
`,
);

const output = fs.createWriteStream("deploy.zip");
const archive = archiver("zip", { zlib: { level: 9 } });

archive.on("error", (err) => {
   throw err;
});

output.on("close", () => {
   console.log(
      `✅ deploy.zip ready (${(archive.pointer() / 1024 / 1024).toFixed(2)} MB)! Drag to Netlify.`,
   );
   fs.unlinkSync("deploy-netlify.toml"); // cleanup temp file
   process.exit(0);
});

archive.pipe(output);
archive.directory("dist/", false);
archive.directory("netlify/", "netlify");
archive.file("deploy-netlify.toml", { name: "netlify.toml" });
archive.finalize();
