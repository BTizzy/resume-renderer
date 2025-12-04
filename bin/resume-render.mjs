#!/usr/bin/env node
import process from 'node:process';
import { renderPdf } from '../src/render-pdf.js';

const args = process.argv.slice(2);

function printUsage() {
  console.log(`Usage: resume-render <input.html> <output.pdf> [options]

Options:
  --scale=<number>         Adjust PDF scale (default: 1)
  --margin=<value>         Uniform margin (e.g. 0.4in or 12mm)
  --margin-top=<value>     Top margin override
  --margin-right=<value>   Right margin override
  --margin-bottom=<value>  Bottom margin override
  --margin-left=<value>    Left margin override
`);
}

if (args.length < 2) {
  printUsage();
  process.exit(1);
}

const [inputPath, outputPath, ...flags] = args;
let scale = 1;
const margin = {};
let marginTouched = false;

for (const flag of flags) {
  if (flag.startsWith('--scale=')) {
    const value = Number(flag.split('=')[1]);
    if (Number.isNaN(value) || value <= 0) {
      console.error('Invalid scale value. Must be a positive number.');
      process.exit(1);
    }
    scale = value;
  } else if (flag.startsWith('--margin=')) {
    const value = flag.split('=')[1];
    margin.top = value;
    margin.right = value;
    margin.bottom = value;
    margin.left = value;
    marginTouched = true;
  } else if (flag.startsWith('--margin-top=')) {
    margin.top = flag.split('=')[1];
    marginTouched = true;
  } else if (flag.startsWith('--margin-right=')) {
    margin.right = flag.split('=')[1];
    marginTouched = true;
  } else if (flag.startsWith('--margin-bottom=')) {
    margin.bottom = flag.split('=')[1];
    marginTouched = true;
  } else if (flag.startsWith('--margin-left=')) {
    margin.left = flag.split('=')[1];
    marginTouched = true;
  } else if (flag === '--help' || flag === '-h') {
    printUsage();
    process.exit(0);
  } else {
    console.error(`Unrecognized option: ${flag}`);
    printUsage();
    process.exit(1);
  }
}

try {
  await renderPdf({
    inputPath,
    outputPath,
    scale,
    margin: marginTouched ? margin : undefined
  });
  console.log(`PDF saved to ${outputPath}`);
} catch (error) {
  console.error(`Failed to render PDF: ${error.message}`);
  process.exit(1);
}
