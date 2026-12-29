// Writes a small redirect page to dist/ for each entry in members.json.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const PEOPLE = "https://anoneurx.com/en-us/people";
const members = JSON.parse(readFileSync("members.json", "utf8"));

const page = (target) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Anoneurx team</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body><p>This page is at <a href="${target}">${target}</a>.</p></body>
</html>
`;

rmSync("dist", { recursive: true, force: true });
const write = (dir, target) => {
  mkdirSync(`dist/${dir}`, { recursive: true });
  writeFileSync(`dist/${dir}/index.html`, page(target));
};
write("", PEOPLE);
write("en-us", PEOPLE);
for (const [slug, target] of Object.entries(members)) {
  write(slug, target);
  write(`en-us/${slug}`, target);
}
writeFileSync("dist/404.html", page(PEOPLE));
writeFileSync("dist/CNAME", "team.anoneurx.com\n");
