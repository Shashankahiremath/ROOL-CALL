const fs = require('fs');
const path = require('path');

const distAssetsDir = path.join(__dirname, 'dist', 'assets');
const files = fs.readdirSync(distAssetsDir);

const cssFile = files.find(f => f.endsWith('.css'));
const jsFile = files.find(f => f.endsWith('.js'));

if (!cssFile || !jsFile) {
  console.error('Could not find dist css or js file!');
  process.exit(1);
}

const css = fs.readFileSync(path.join(distAssetsDir, cssFile), 'utf8');
const js = fs.readFileSync(path.join(distAssetsDir, jsFile), 'utf8');
const safeJs = js.replace(/<\/script>/gi, '<\\/script>');

// Load custom vector favicon SVG as inline data URI for 100% offline icon support
const faviconSvgPath = path.join(__dirname, 'public', 'favicon.svg');
const faviconSvg = fs.existsSync(faviconSvgPath) ? fs.readFileSync(faviconSvgPath, 'utf8') : '';
const faviconDataUri = faviconSvg ? 'data:image/svg+xml;utf8,' + encodeURIComponent(faviconSvg) : './favicon.svg';

// Helper function to generate standalone HTML
function generateStandaloneHtml(title, defaultTheme = '') {
  const themeInitScript = defaultTheme 
    ? `<script>try { localStorage.setItem('attendtrack_design_theme', '${defaultTheme}'); document.documentElement.setAttribute('data-design', '${defaultTheme}'); } catch(e){}</script>`
    : '';

  const bgColor = defaultTheme === 'supernova'
    ? '#fdf2fa'
    : defaultTheme === 'modern'
      ? '#070a13'
      : defaultTheme === 'cosmic-pop'
        ? '#090b1a'
        : '#05060f';

  return `<!doctype html>
<html lang="en" class="dark"${defaultTheme ? ` data-design="${defaultTheme}"` : ''}>
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="${faviconDataUri}" />
    <link rel="apple-touch-icon" href="./app-icon.png" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="ROOL CALL - College Attendance Shortage &amp; Bunk Intelligence System with Galaxy, Modern Studio, Cosmic Pop &amp; Supernova Themes." />
    <!-- Google Font Plus Jakarta Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet">
    <style>
      html, body {
        background-color: ${bgColor};
        color: ${defaultTheme === 'supernova' ? '#3b0764' : '#f1f5f9'};
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        min-height: 100vh;
        margin: 0;
        padding: 0;
      }
      ${css}
    </style>
    ${themeInitScript}
  </head>
  <body class="bg-[#05060f] text-slate-100 min-h-screen antialiased selection:bg-indigo-600 selection:text-white">
    <div id="root"></div>
    <script>
      ${safeJs}
    </script>
  </body>
</html>`;
}

// Hybrid index.html: Works directly when double-clicked via file:///, and also works with Vite dev server!
const hybridIndexHtml = `<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="${faviconDataUri}" />
    <link rel="apple-touch-icon" href="./app-icon.png" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ROOL CALL - Multi-Theme Attendance Suite</title>
    <meta name="description" content="ROOL CALL - College Attendance Shortage &amp; Bunk Intelligence System with Galaxy, Modern Studio, Cosmic Pop &amp; Supernova Themes." />
    <!-- Google Font Plus Jakarta Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet">
    <style id="file-standalone-css">
      html, body {
        background-color: #090b1a;
        color: #f1f5f9;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        min-height: 100vh;
        margin: 0;
        padding: 0;
      }
      ${css}
    </style>
    <script>
      if (window.location.protocol !== 'file:') {
        var el = document.getElementById('file-standalone-css');
        if (el) el.remove();
      }
    </script>
  </head>
  <body class="bg-[#090b1a] text-slate-100 min-h-screen antialiased selection:bg-indigo-600 selection:text-white">
    <div id="root"></div>
    <script>
      if (window.location.protocol === 'file:') {
        ${safeJs}
      }
    </script>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`;

// Ensure designs folders exist
const designsDir = path.join(__dirname, 'designs');
const galaxyDesignDir = path.join(designsDir, 'old-galaxy-design');
const modernDesignDir = path.join(designsDir, 'new-modern-design');
if (!fs.existsSync(designsDir)) fs.mkdirSync(designsDir);
if (!fs.existsSync(galaxyDesignDir)) fs.mkdirSync(galaxyDesignDir);
if (!fs.existsSync(modernDesignDir)) fs.mkdirSync(modernDesignDir);

// 1. Create ROOL-CALL.html in root folder (Master multi-theme app with instant 1-click switcher)
const masterHtml = generateStandaloneHtml('ROOL CALL - Multi-Theme Attendance Suite');
fs.writeFileSync(path.join(__dirname, 'ROOL-CALL.html'), masterHtml, 'utf8');

// 2. Create Saved Old Design: ROOL-CALL-Galaxy-OldDesign.html
const galaxyHtml = generateStandaloneHtml('ROOL CALL - Galaxy Edition (Old Design)', 'galaxy');
fs.writeFileSync(path.join(__dirname, 'ROOL-CALL-Galaxy-OldDesign.html'), galaxyHtml, 'utf8');
fs.writeFileSync(path.join(galaxyDesignDir, 'AstroRoll-Galaxy.html'), galaxyHtml, 'utf8');

// 3. Create Saved Modern Studio Design: ROOL-CALL-Modern-NewDesign.html
const modernHtml = generateStandaloneHtml('ROOL CALL Studio - Modern Clean Design', 'modern');
fs.writeFileSync(path.join(__dirname, 'ROOL-CALL-Modern-NewDesign.html'), modernHtml, 'utf8');
fs.writeFileSync(path.join(modernDesignDir, 'AstroRoll-Modern.html'), modernHtml, 'utf8');

// 4. Create Saved Cosmic Pop Design: ROOL-CALL-CosmicPop.html
const cosmicPopHtml = generateStandaloneHtml('ROOL CALL - Cosmic Pop (Neo-Galaxy Brutal)', 'cosmic-pop');
fs.writeFileSync(path.join(__dirname, 'ROOL-CALL-CosmicPop.html'), cosmicPopHtml, 'utf8');

// 5. Create Saved Supernova Pastel Design: ROOL-CALL-SupernovaPastel.html
const supernovaHtml = generateStandaloneHtml('ROOL CALL - Supernova Pastel (Pink Nebula Brutal)', 'supernova');
fs.writeFileSync(path.join(__dirname, 'ROOL-CALL-SupernovaPastel.html'), supernovaHtml, 'utf8');

// 6. Update root index.html so opening index.html directly via file:/// or Vite works immediately!
fs.writeFileSync(path.join(__dirname, 'index.html'), hybridIndexHtml, 'utf8');

// 7. Update dist/index.html
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), masterHtml, 'utf8');

console.log('Successfully generated:');
console.log('  1. ROOL-CALL.html (Master app with real-time 1-click theme switcher)');
console.log('  2. ROOL-CALL-Galaxy-OldDesign.html (Saved Galaxy design)');
console.log('  3. ROOL-CALL-Modern-NewDesign.html (Saved Modern Studio design)');
console.log('  4. ROOL-CALL-CosmicPop.html (Saved Cosmic Pop Neo-Galaxy design)');
console.log('  5. ROOL-CALL-SupernovaPastel.html (Saved Supernova Pastel design)');
console.log('  6. index.html (Hybrid Vite & offline runner)');
