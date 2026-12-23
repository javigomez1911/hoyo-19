import { build } from 'esbuild';
const c = { bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], logLevel: 'warning' };
if (process.argv[2]) await build({ ...c, entryPoints: [`src/${process.argv[2]}.js`], outfile: `pruebas/${process.argv[3]}.js` });
else await build({ ...c, entryPoints: ['src/main.js'], outfile: 'juego.js' });
