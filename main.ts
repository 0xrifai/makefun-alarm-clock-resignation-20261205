import { mkdirSync, writeFileSync } from "node:fs";

// Your Alarm Clock's Resignation Letter, In One Line
// A clock that has taken its 6 a.m. shift seriously for nine years hands in
// its notice in proper form: the grievance is unpaid overtime and thousands
// of snoozes, the last day is tomorrow, and the kettle inherits the shift
// because it boils once and never asks twice.
const line =
  "After nine years of unpaid 6 a.m. overtime and 4,127 snoozes, I resign, effective tomorrow. The kettle takes my shift \u2014 it boils, and it never asks twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
