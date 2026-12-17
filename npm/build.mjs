// Copies today's list into the package and sets the version to 1.0.YYYYMMDDHH. Run by the weekly publish job.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
const here = new URL(".", import.meta.url);
copyFileSync(new URL("../domains.json", here), new URL("domains.json", here));
copyFileSync(new URL("../LICENSE", here), new URL("LICENSE", here));
const data = JSON.parse(readFileSync(new URL("domains.json", here), "utf8"));
const pkg = JSON.parse(readFileSync(new URL("package.json", here), "utf8"));
// list date plus the UTC hour of the build, so a second release on the same day gets a higher version
const hour = String(new Date().getUTCHours()).padStart(2, "0");
pkg.version = `1.0.${data.updated.replaceAll("-", "")}${hour}`;
writeFileSync(new URL("package.json", here), JSON.stringify(pkg, null, 2) + "\n");
console.log(`${pkg.name}@${pkg.version}: ${data.count} domains from ${data.updated}`);
