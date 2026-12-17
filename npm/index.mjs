import { createRequire } from "node:module";
const lib = createRequire(import.meta.url)("./index.js");
export const { isDisposable, domains, updated, count, delayDays, realtime } = lib;
export default lib;
