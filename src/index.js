import fs from 'fs';
import path from 'path';
import { deobfuscate } from './deobfuscator.js';

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('Usage: node src/index.js <input-file> [output-file]');
    console.log('');
    console.log('Examples:');
    console.log('  node src/index.js examples/obfuscated.lua');
    console.log('  node src/index.js examples/obfuscated.lua output.lua');
    process.exit(1);
  }

  const inputFile = args[0];
  const outputFile = args[1] || null;

  if (!fs.existsSync(inputFile)) {
    console.error(`Error: File not found: ${inputFile}`);
    process.exit(1);
  }

  const obfuscatedCode = fs.readFileSync(inputFile, 'utf8');

  console.log('Starting deobfuscation...\n');

  const deobfuscatedCode = deobfuscate(obfuscatedCode);

  if (outputFile) {
    fs.writeFileSync(outputFile, deobfuscatedCode, 'utf8');
    console.log(`\nDeobfuscated code saved to: ${outputFile}`);
  } else {
    console.log('Deobfuscated code:');
    console.log('='.repeat(60));
    console.log(deobfuscatedCode);
    console.log('='.repeat(60));
  }
}

main();
