import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';

/**
 * Render a local HTML resume file to PDF using Puppeteer.
 * @param {Object} options
 * @param {string} options.inputPath - Absolute or relative path to the HTML file.
 * @param {string} options.outputPath - Desired PDF output path.
 * @param {number} [options.scale=1] - Optional scale factor (useful if you need to shrink content).
 * @param {Object} [options.margin] - Optional margin overrides accepted by Puppeteer's page.pdf.
 * @param {string} [options.waitUntil='networkidle0'] - Puppeteer wait mode before PDF render.
 */
export async function renderPdf({
  inputPath,
  outputPath,
  scale = 1,
  margin,
  waitUntil = 'networkidle0'
}) {
  if (!inputPath) throw new Error('inputPath is required');
  if (!outputPath) throw new Error('outputPath is required');

  const resolvedInput = path.resolve(inputPath);
  const resolvedOutput = path.resolve(outputPath);

  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const fileUrl = pathToFileURL(resolvedInput).href;
    await page.goto(fileUrl, { waitUntil });

    await page.pdf({
      path: resolvedOutput,
      format: 'letter',
      printBackground: true,
      margin: margin ?? {
        top: '0in',
        bottom: '0in',
        left: '0in',
        right: '0in'
      },
      scale
    });
  } finally {
    await browser.close();
  }
}
