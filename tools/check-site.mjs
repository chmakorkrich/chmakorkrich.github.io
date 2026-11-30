import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const outputDir = join(process.cwd(), 'public');
const expectedPages = [
  'index.html',
  'about/index.html',
  'archives/index.html',
  'categories/index.html',
  'posts/planning/index.html',
  'posts/fluffy/index.html',
  'posts/artificial/index.html',
  'posts/flowstate/index.html',
  'posts/cpts/index.html',
  'posts/cpts-tips/index.html',
  'posts/speednet/index.html',
  'posts/ws-sqli/index.html',
  'tags/index.html',
  'atom.xml',
  'search.xml',
  'sitemap.xml'
];

const failures = [];

for (const page of expectedPages) {
  if (!existsSync(join(outputDir, page))) failures.push(`Missing expected output: /${page}`);
}

function walk(directory) {
  return readdirSync(directory).flatMap(name => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function resolveLocalPath(rawUrl) {
  const withoutSuffix = rawUrl.split(/[?#]/, 1)[0];
  if (!withoutSuffix || !withoutSuffix.startsWith('/') || withoutSuffix.startsWith('//')) return null;

  let decoded;
  try {
    decoded = decodeURIComponent(withoutSuffix);
  } catch {
    failures.push(`Invalid URL encoding: ${rawUrl}`);
    return null;
  }

  const relative = normalize(decoded).replace(/^\/+/, '');
  const candidate = join(outputDir, relative);
  if (extname(candidate)) return candidate;
  return join(candidate, 'index.html');
}

const htmlFiles = walk(outputDir).filter(path => path.endsWith('.html'));
const attributePattern = /(?:href|src)=["']([^"']+)["']/g;

for (const htmlFile of htmlFiles) {
  const html = readFileSync(htmlFile, 'utf8');

  if (html.includes('{: .prompt-') || html.includes('{% note')) {
    failures.push(`Unrendered migration syntax in ${htmlFile}`);
  }

  for (const match of html.matchAll(attributePattern)) {
    const localPath = resolveLocalPath(match[1]);
    if (localPath && !existsSync(localPath)) {
      failures.push(`Broken local reference ${match[1]} in ${htmlFile}`);
    }
  }
}

if (failures.length) {
  console.error(`Site validation failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Validated ${htmlFiles.length} HTML files and ${expectedPages.length} required outputs.`);
