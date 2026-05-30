
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');
const distDir = path.join(__dirname, '..', 'dist');
const srcServer = path.join(__dirname, '..', 'server.js');
const srcPackage = path.join(__dirname, '..', 'package.json');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy public files
const publicFiles = fs.readdirSync(publicDir);
publicFiles.forEach(file => {
  const src = path.join(publicDir, file);
  const dest = path.join(distDir, file);
  if (fs.lstatSync(src).isFile()) {
    fs.copyFileSync(src, dest);
  }
});

// Copy server and package.json
fs.copyFileSync(srcServer, path.join(distDir, 'server.js'));
const packageJson = JSON.parse(fs.readFileSync(srcPackage, 'utf8'));
// Remove dev scripts from dist package
delete packageJson.scripts.dev;
delete packageJson.scripts.build;
fs.writeFileSync(path.join(distDir, 'package.json'), JSON.stringify(packageJson, null, 2));

console.log('✅ Build complete! Files saved to dist directory!');
