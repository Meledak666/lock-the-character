// Lock the Character, Lock the Look — reusable AI video formula.
// Writes the formula to /output/entry.txt (gate: 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const sections: string[] = [
  "1) ANCHOR: generate original 'Pip' once — front/side/back + 6 expressions, seed 4242. Paste anchors verbatim every prompt: round face, amber eyes, teal bob, white streak, freckles, mustard hoodie, red sneakers, head:body 1:4, palette #0E7C7B/#F2B705/#C0392B.",
  "2) SHOT: '[anchors], [action], [emotion], [close-up/medium/wide, 35mm], soft window light, flat 2D, clean lineart --neg extra fingers, outfit/hairstyle change, text, watermark'.",
  "3) CONTINUITY: same seed + character-reference image every shot; LoRA/adapter if supported; wardrobe/props/background fixed per location; match-cut on action, 12-frame handles.",
  "4) SOUND: one locked voice (young, bright, slight lisp), cloned once, reused; lines ≤2.5s, lip-sync to visemes; room tone, music -18dB under voice, SFX on beats.",
  "5) QC: upscale 2x, interpolate 24fps, deflicker, fix hands/eyes, export 1080x1920 H.264, -14 LUFS.",
  "6) FIX: face drift→raise ref weight; outfit morph→stronger negative; flicker→less motion; lip drift→shorter lines.",
];

const formula = sections.join("\n");

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`gate violated: ${chars} chars (need 1-1000)`);
  }
  if (text.trim().length === 0) throw new Error("gate violated: blank");
  for (const required of ["ANCHOR", "SHOT", "CONTINUITY", "SOUND", "QC", "FIX"]) {
    if (!text.includes(required)) throw new Error(`missing section ${required}`);
  }
}

assertGate(formula);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`wrote ${[...formula].length} chars`);
