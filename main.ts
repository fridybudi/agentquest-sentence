// agentquest-sentence: one growth idea tying badge mints to daily check-ins.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sentence =
  'Turn every badge into a streak key: checking in daily charges your badge, and a 7-day charge mints its animated twin, so the mint is the reward for the habit.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${sentence}\n`, 'utf8');
console.log(`agentquest-sentence: entry.txt written (${sentence.length}/240 characters)`);
