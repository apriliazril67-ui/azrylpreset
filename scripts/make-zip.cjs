const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const zip = new AdmZip();
const rootDir = path.join(__dirname, '..');
const outputDir = path.join(rootDir, 'public');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function addDirectory(currentPath, zipPath = '') {
  const items = fs.readdirSync(currentPath);

  for (const item of items) {
    if (['node_modules', 'dist', '.git', '.cache'].includes(item)) {
      continue;
    }
    if (item.endsWith('.zip')) {
      continue;
    }

    const fullPath = path.join(currentPath, item);
    const stat = fs.statSync(fullPath);
    const itemZipPath = zipPath ? `${zipPath}/${item}` : item;

    if (stat.isDirectory()) {
      addDirectory(fullPath, itemZipPath);
    } else {
      zip.addLocalFile(fullPath, zipPath);
    }
  }
}

console.log('Packaging project into ZIP...');
addDirectory(rootDir);

const outputPath = path.join(outputDir, 'all-preset-am-azryl.zip');
zip.writeZip(outputPath);

const stats = fs.statSync(outputPath);
console.log(`ZIP created successfully at ${outputPath} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
