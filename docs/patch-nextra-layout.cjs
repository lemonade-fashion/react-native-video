const fs = require('node:fs');
const path = require('node:path');

const packageDir = path.dirname(require.resolve('nextra-theme-docs/package.json'));
const packageVersion = require(path.join(packageDir, 'package.json')).version;
if (packageVersion !== '4.6.1') {
  throw new Error(`Review Nextra layout patch for version ${packageVersion}`);
}

const layoutPath = path.join(packageDir, 'dist', 'layout.js');
const source = fs.readFileSync(layoutPath, 'utf8');
const before = 'LayoutPropsSchema.safeParse(themeConfig)';
const after = 'LayoutPropsSchema.safeParse({ children, ...themeConfig })';
const occurrences = source.split(before).length - 1;
if (occurrences === 1) {
  fs.writeFileSync(layoutPath, source.replace(before, after));
} else if (!source.includes(after)) {
  throw new Error(`Expected Nextra layout validation call once, found ${occurrences}`);
}
