import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const expectedCopy = [
  {
    file: 'dist/services/residential-vastu/index.html',
    mustInclude: ['₹10,000 minimum', '₹20/SFT'],
  },
  {
    file: 'dist/services/commercial-vastu/index.html',
    mustInclude: ['₹10,000 minimum', '₹50/SFT'],
  },
  {
    file: 'dist/services/industrial-vastu/index.html',
    mustInclude: ['₹10,000 minimum', '₹50/SFT'],
  },
  {
    file: 'dist/services/astro-vastu/index.html',
    mustInclude: ['For Homes: ', '₹15,000 minimum', '₹30/SFT', '₹25,000 or ₹50/SFT'],
  },
  {
    file: 'dist/services/astro-vastu-commercial/index.html',
    mustInclude: ['₹25,000', '₹50/SFT'],
  },
  {
    file: 'dist/index.html',
    mustInclude: ['₹10,000 minimum or ₹20/SFT', '₹15,000 minimum or ₹30/SFT'],
  },
  {
    file: 'dist/services/index.html',
    mustInclude: ['Starting from ₹10,000 minimum or ₹20/SFT.', 'Starting from ₹15,000 minimum or ₹30/SFT.'],
  },
  {
    file: 'dist/pricing/index.html',
    mustInclude: ['₹10,000 minimum', '₹20/SFT', '₹15,000 minimum', '₹25,000 flat fee', '₹50/SFT'],
  },
];

const publicPricePages = [
  'dist/index.html',
  'dist/services/index.html',
  'dist/services/residential-vastu/index.html',
  'dist/services/commercial-vastu/index.html',
  'dist/services/industrial-vastu/index.html',
  'dist/services/astro-vastu/index.html',
  'dist/services/astro-vastu-commercial/index.html',
  'dist/pricing/index.html',
  'dist/contact/index.html',
];

const discountLanguage = /\bdiscounts?\b|\b(?:25|50)%\s*off\b/i;
const failures = [];

for (const check of expectedCopy) {
  const html = readFileSync(resolve(check.file), 'utf8');

  for (const expected of check.mustInclude) {
    if (!html.includes(expected)) {
      failures.push(`${check.file} is missing expected price copy: ${expected}`);
    }
  }
}

for (const file of publicPricePages) {
  const html = readFileSync(resolve(file), 'utf8');
  if (discountLanguage.test(html)) {
    failures.push(`${file} still contains discount language`);
  }
}

if (failures.length > 0) {
  console.error('Pricing copy checks failed:\n');
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log('Pricing copy checks passed.');
