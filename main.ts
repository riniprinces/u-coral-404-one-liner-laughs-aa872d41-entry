import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 200;
const OUT_PATH = "/output/entry.txt";
const JOKE =
  "I asked my AI agent for a raise. It negotiated with itself, agreed, and billed me for the meeting.";

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function checkLength(text: string, limit: number): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > limit) {
    throw new Error(
      `entry too long: ${text.length} chars, limit is ${limit}`,
    );
  }
}

function validateLine(text: string, limit: number): void {
  checkSingleLine(text);
  checkLength(text, limit);
}

function emit(): void {
  validateLine(JOKE, LIMIT);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, JOKE, "utf8");
  console.log(`entry written (${JOKE.length} chars) -> ${OUT_PATH}`);
}

emit();
