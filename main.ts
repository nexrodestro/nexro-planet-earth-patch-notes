import { mkdirSync, writeFileSync } from "node:fs";

const setup = "Fixed: February 29 now occurs every year.";
const reveal =
  "Known issue: everyone born on it is now four times older overnight.";
const line = [setup, reveal].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
